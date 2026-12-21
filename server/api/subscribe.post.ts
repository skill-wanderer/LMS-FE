/**
 * POST /api/subscribe
 *
 * Newsletter subscription. There is no double opt-in: the address goes straight
 * to the newsletter service, which adds it to the list and sends the welcome
 * email. Cloudflare Turnstile checks the visitor first, once its keys are set.
 *
 * Requires NUXT_NEWSLETTER_SITE_KEY. NUXT_TURNSTILE_SECRET_KEY turns the bot
 * check on, together with NUXT_PUBLIC_TURNSTILE_SITE_KEY for the form.
 */
import { getHeader, setResponseHeader, setResponseStatus } from 'h3'
import type { H3Event } from 'h3'
import type {
  SubscribeFailureResponse,
  SubscribeRequest,
  SubscribeResponse,
  SubscribeSource,
  SubscribeSuccessResponse,
} from '~/types/subscribe'
import { addSubscriber } from '../services/newsletter'
import { verifyTurnstile } from '../services/turnstile'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_EMAIL_LENGTH = 254
const THROTTLE_WINDOW_MS = 60_000

const SUBSCRIBED_MESSAGE = 'You’re in! Check your inbox for a welcome email.'
const ALREADY_SUBSCRIBED_MESSAGE = 'You’re already on the list. Nothing more to do.'
const INVALID_EMAIL_MESSAGE = 'Please enter a valid email address.'
const UNAVAILABLE_MESSAGE = 'Subscriptions are temporarily unavailable. Please try again later.'
const VERIFICATION_FAILED_MESSAGE = 'The security check failed. Please try again.'
const THROTTLED_MESSAGE = 'Please wait a moment before trying again.'

/** Best-effort per-isolate throttle. Not a substitute for edge rate limiting. */
const throttle = new Map<string, number>()

/** Keep addresses out of logs while staying useful for support. */
function maskEmail(email: string): string {
  const [localPart = '', domain = ''] = email.split('@')
  if (!localPart || !domain) return 'invalid-email'
  const visible = localPart.slice(0, 2)
  return `${visible}${'*'.repeat(Math.max(localPart.length - visible.length, 0))}@${domain}`
}

function getClientKey(event: H3Event): string {
  const forwardedFor = getHeader(event, 'x-forwarded-for')?.split(',')[0]?.trim()
  return getHeader(event, 'cf-connecting-ip')
    || getHeader(event, 'x-real-ip')
    || forwardedFor
    || event.node.req.socket?.remoteAddress
    || 'unknown-client'
}

function pruneThrottle(now: number) {
  for (const [key, lastAttemptAt] of throttle.entries()) {
    if (now - lastAttemptAt >= THROTTLE_WINDOW_MS) throttle.delete(key)
  }
}

function getSource(value: unknown): SubscribeSource {
  return value === 'home' ? 'home' : 'unknown'
}

function log(level: 'info' | 'warn' | 'error', payload: Record<string, unknown>) {
  const entry = JSON.stringify({ scope: 'subscribe', timestamp: new Date().toISOString(), ...payload })
  if (level === 'error') console.error(entry)
  else if (level === 'warn') console.warn(entry)
  else console.info(entry)
}

function fail(
  event: H3Event,
  httpStatus: number,
  response: Omit<SubscribeFailureResponse, 'ok'>,
  context: { level?: 'warn' | 'error', [key: string]: unknown } = {},
): SubscribeFailureResponse {
  const { level = 'warn', ...logContext } = context

  setResponseStatus(event, httpStatus)
  setResponseHeader(event, 'Cache-Control', 'no-store')
  if (typeof response.retryAfterSeconds === 'number') {
    setResponseHeader(event, 'Retry-After', String(response.retryAfterSeconds))
  }

  log(level, {
    event: 'subscribe.failure',
    status: response.status,
    code: response.code,
    ...logContext,
  })

  return { ok: false, ...response }
}

function succeed(
  event: H3Event,
  response: Omit<SubscribeSuccessResponse, 'ok'>,
  context: Record<string, unknown> = {},
): SubscribeSuccessResponse {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  log('info', { event: 'subscribe.success', status: response.status, ...context })
  return { ok: true, ...response }
}

export default defineEventHandler(async (event): Promise<SubscribeResponse> => {
  let body: Partial<SubscribeRequest> | null = null

  try {
    body = await readBody<Partial<SubscribeRequest>>(event)
  } catch {
    body = null
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return fail(event, 400, {
      status: 'invalid',
      code: 'SUBSCRIBE_INVALID_BODY',
      message: 'Invalid request body.',
      retryable: false,
    })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const source = getSource(body.source)
  const maskedEmail = email ? maskEmail(email) : 'missing-email'

  if (!email) {
    return fail(event, 400, {
      status: 'invalid',
      code: 'SUBSCRIBE_EMAIL_REQUIRED',
      message: 'Email is required.',
      retryable: false,
    }, { maskedEmail, source })
  }

  if (email.length > MAX_EMAIL_LENGTH) {
    return fail(event, 400, {
      status: 'invalid',
      code: 'SUBSCRIBE_EMAIL_TOO_LONG',
      message: INVALID_EMAIL_MESSAGE,
      retryable: false,
    }, { maskedEmail, source })
  }

  if (!EMAIL_PATTERN.test(email)) {
    return fail(event, 400, {
      status: 'invalid',
      code: 'SUBSCRIBE_INVALID_EMAIL',
      message: INVALID_EMAIL_MESSAGE,
      retryable: false,
    }, { maskedEmail, source })
  }

  const now = Date.now()
  const clientKey = getClientKey(event)

  pruneThrottle(now)

  const lastAttemptAt = throttle.get(clientKey)

  if (typeof lastAttemptAt === 'number' && now - lastAttemptAt < THROTTLE_WINDOW_MS) {
    const retryAfterSeconds = Math.max(Math.ceil((THROTTLE_WINDOW_MS - (now - lastAttemptAt)) / 1000), 1)

    return fail(event, 429, {
      status: 'throttled',
      code: 'SUBSCRIBE_THROTTLED',
      message: THROTTLED_MESSAGE,
      retryable: true,
      retryAfterSeconds,
    }, { maskedEmail, source, retryAfterSeconds })
  }

  const runtimeConfig = useRuntimeConfig(event)
  const apiUrl = runtimeConfig.newsletterApiUrl?.trim()
  const siteKey = runtimeConfig.newsletterSiteKey?.trim()
  const turnstileSecretKey = runtimeConfig.turnstileSecretKey?.trim()

  if (!apiUrl || !siteKey) {
    return fail(event, 503, {
      status: 'unavailable',
      code: 'SUBSCRIBE_CONFIG_MISSING',
      message: UNAVAILABLE_MESSAGE,
      retryable: true,
    }, { maskedEmail, source, level: 'error' })
  }

  try {
    if (turnstileSecretKey) {
      const { passed, errors } = await verifyTurnstile(turnstileSecretKey, body.turnstileToken)

      if (!passed) {
        return fail(event, 403, {
          status: 'failed',
          code: 'SUBSCRIBE_VERIFICATION_FAILED',
          message: VERIFICATION_FAILED_MESSAGE,
          retryable: true,
        }, { maskedEmail, source, turnstileErrors: errors })
      }
    }

    // Counted only now, so that a visitor whose security check failed can try again at once.
    throttle.set(clientKey, now)

    const outcome = await addSubscriber(apiUrl, siteKey, email)

    if (outcome === 'invalid_email') {
      return fail(event, 400, {
        status: 'invalid',
        code: 'SUBSCRIBE_INVALID_EMAIL',
        message: INVALID_EMAIL_MESSAGE,
        retryable: false,
      }, { maskedEmail, source })
    }

    return succeed(event, {
      status: outcome,
      message: outcome === 'subscribed' ? SUBSCRIBED_MESSAGE : ALREADY_SUBSCRIBED_MESSAGE,
    }, { maskedEmail, source })
  } catch (error) {
    return fail(event, 502, {
      status: 'unavailable',
      code: 'SUBSCRIBE_PROVIDER_EXCEPTION',
      message: UNAVAILABLE_MESSAGE,
      retryable: true,
    }, { maskedEmail, source, error: String(error), level: 'error' })
  }
})

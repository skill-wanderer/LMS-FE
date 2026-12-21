/**
 * Newsletter subscription contract shared between the client component
 * (app/components/TheSubscribe.vue) and the server handler
 * (server/api/subscribe.post.ts).
 */

/** Where on the site the subscription was submitted from. */
export type SubscribeSource = 'home' | 'unknown'

export interface SubscribeRequest {
  email: string
  source?: SubscribeSource
  /** From app/utils/turnstile.ts. Required once Turnstile's keys are set. */
  turnstileToken?: string
}

/**
 * `subscribed`         — on the list now; the newsletter service sends the welcome email.
 * `already_subscribed` — was on the list already, so there is no second welcome email.
 */
export type SubscribeSuccessStatus = 'subscribed' | 'already_subscribed'

export type SubscribeFailureStatus = 'invalid' | 'throttled' | 'unavailable' | 'failed'

export type SubscribeFailureCode =
  | 'SUBSCRIBE_INVALID_BODY'
  | 'SUBSCRIBE_EMAIL_REQUIRED'
  | 'SUBSCRIBE_EMAIL_TOO_LONG'
  | 'SUBSCRIBE_INVALID_EMAIL'
  | 'SUBSCRIBE_THROTTLED'
  | 'SUBSCRIBE_CONFIG_MISSING'
  | 'SUBSCRIBE_VERIFICATION_FAILED'
  | 'SUBSCRIBE_PROVIDER_EXCEPTION'

export interface SubscribeSuccessResponse {
  ok: true
  status: SubscribeSuccessStatus
  message: string
}

export interface SubscribeFailureResponse {
  ok: false
  status: SubscribeFailureStatus
  code: SubscribeFailureCode
  message: string
  retryable: boolean
  retryAfterSeconds?: number
}

export type SubscribeResponse = SubscribeSuccessResponse | SubscribeFailureResponse

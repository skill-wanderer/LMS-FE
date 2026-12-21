import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { beforeEach, mock, test } from 'node:test'
import { createApp, defineEventHandler, readBody, toWebHandler } from 'h3'
import { createJiti } from 'jiti'

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const SERVICE = 'https://newsletter.example.com/api/v1/subscribe'

// What Nuxt imports into the route by itself.
let config
Object.assign(globalThis, { defineEventHandler, readBody, useRuntimeConfig: () => config })

const jiti = createJiti(import.meta.url, {
  alias: { '~': fileURLToPath(new URL('../app', import.meta.url)) },
})
const route = await jiti.import('../server/api/subscribe.post.ts', { default: true })
const handle = toWebHandler(createApp().use(route))

// Answers for Cloudflare and the newsletter service, by URL, and the requests they got.
let answers
let requests

beforeEach(() => {
  config = { newsletterApiUrl: 'https://newsletter.example.com/', newsletterSiteKey: 'dojo-key', turnstileSecretKey: '' }
  answers = { [SERVICE]: [201, { status: 'subscribed' }], [SITEVERIFY]: [200, { success: true }] }
  requests = []
  mock.restoreAll()
  for (const level of ['info', 'warn', 'error']) mock.method(console, level, () => {})
  mock.method(globalThis, 'fetch', async (url, init) => {
    requests.push({ url, headers: init.headers, body: JSON.parse(init.body) })
    if (answers[url] instanceof Error) throw answers[url]
    const [status, body] = answers[url]
    return Response.json(body, { status })
  })
})

// Each test is a visitor of its own, so they don't share a throttle.
let visitors = 0
const newVisitor = () => `203.0.113.${++visitors}`

async function subscribe(body, visitor = newVisitor()) {
  const response = await handle(new Request('https://dojo.example.com/api/subscribe', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'cf-connecting-ip': visitor },
    body: JSON.stringify(body),
  }))
  return { http: response.status, ...await response.json() }
}

test('sends new subscribers to the newsletter service with the site key', async () => {
  const result = await subscribe({ email: ' Reader@Example.com ', source: 'home' })

  assert.equal(result.http, 200)
  assert.equal(result.ok, true)
  assert.equal(result.status, 'subscribed')
  assert.deepEqual(requests.map(({ url, body }) => ({ url, body })), [{ url: SERVICE, body: { email: 'reader@example.com' } }])
  assert.equal(requests[0].headers['x-site-key'], 'dojo-key')
})

test('tells people who are on the list already, without promising an email', async () => {
  answers[SERVICE] = [200, { status: 'already_subscribed' }]
  const result = await subscribe({ email: 'reader@example.com' })

  assert.equal(result.status, 'already_subscribed')
  assert.doesNotMatch(result.message, /inbox|email/i)
})

test('rejects invalid addresses, whether the route or the service notices', async () => {
  assert.equal((await subscribe({ email: 'not-an-email' })).code, 'SUBSCRIBE_INVALID_EMAIL')
  assert.equal(requests.length, 0)

  answers[SERVICE] = [400, { error: 'invalid_email' }]
  const result = await subscribe({ email: 'reader@example.c' })
  assert.equal(result.http, 400)
  assert.equal(result.code, 'SUBSCRIBE_INVALID_EMAIL')
})

test('never reports success when the service refuses, is down, or is something else', async () => {
  for (const answer of [[401, { error: 'unauthorized' }], [503, {}], [200, { hello: 'world' }], new TypeError('fetch failed')]) {
    answers[SERVICE] = answer
    const result = await subscribe({ email: 'reader@example.com' })
    assert.equal(result.http, 502)
    assert.equal(result.code, 'SUBSCRIBE_PROVIDER_EXCEPTION')
  }
})

test('is unavailable without a site key', async () => {
  config.newsletterSiteKey = ''
  const result = await subscribe({ email: 'reader@example.com' })

  assert.equal(result.http, 503)
  assert.equal(result.code, 'SUBSCRIBE_CONFIG_MISSING')
  assert.equal(requests.length, 0)
})

test('with Turnstile on, only checked visitors reach the service, and a failed check can be retried at once', async () => {
  config.turnstileSecretKey = 'turnstile-secret'
  const visitor = newVisitor()

  assert.equal((await subscribe({ email: 'reader@example.com' }, visitor)).code, 'SUBSCRIBE_VERIFICATION_FAILED')
  assert.equal(requests.length, 0)

  answers[SITEVERIFY] = [200, { 'success': false, 'error-codes': ['timeout-or-duplicate'] }]
  const rejected = await subscribe({ email: 'reader@example.com', turnstileToken: 'used-token' }, visitor)
  assert.equal(rejected.http, 403)
  assert.deepEqual(requests, [{ url: SITEVERIFY, headers: { 'content-type': 'application/json' }, body: { secret: 'turnstile-secret', response: 'used-token' } }])

  answers[SITEVERIFY] = [200, { success: true }]
  assert.equal((await subscribe({ email: 'reader@example.com', turnstileToken: 'good-token' }, visitor)).status, 'subscribed')
  assert.equal(requests.at(-1).url, SERVICE)
})

test('lets each visitor subscribe once a minute', async () => {
  const visitor = newVisitor()
  assert.equal((await subscribe({ email: 'reader@example.com' }, visitor)).ok, true)

  const again = await subscribe({ email: 'other@example.com' }, visitor)
  assert.equal(again.http, 429)
  assert.ok(again.retryAfterSeconds > 0 && again.retryAfterSeconds <= 60)
  assert.equal((await subscribe({ email: 'other@example.com' })).ok, true)
})

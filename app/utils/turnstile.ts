/**
 * Cloudflare Turnstile, which keeps bots off the subscribe form. Nothing loads from Cloudflare
 * until someone submits the form, and the widget shows only if Cloudflare wants a click.
 * https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/
 */

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

interface Turnstile {
  render: (container: HTMLElement, options: Record<string, unknown>) => string
  remove: (widgetId: string) => void
}

let loading: Promise<Turnstile> | undefined

function loadTurnstile(): Promise<Turnstile> {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.onload = () => resolve((window as unknown as { turnstile: Turnstile }).turnstile)
    script.onerror = () => {
      loading = undefined // so that the next try loads it again
      script.remove()
      reject(new Error('Turnstile could not be loaded'))
    }
    document.head.append(script)
  })
  return loading
}

/**
 * Checks the visitor and returns a token for the server, which can use it once, within five minutes.
 * Throws when the check fails or can't run, for example because of an ad blocker.
 */
export async function getTurnstileToken(siteKey: string, container: HTMLElement): Promise<string> {
  const turnstile = await loadTurnstile()
  let widgetId: string | undefined

  try {
    return await new Promise<string>((resolve, reject) => {
      widgetId = turnstile.render(container, {
        sitekey: siteKey,
        action: 'subscribe',
        theme: 'dark',
        appearance: 'interaction-only',
        retry: 'never',
        callback: resolve,
        'before-interactive-callback': () => { container.style.marginTop = '16px' },
        'error-callback': (code: string) => reject(new Error(`Turnstile error ${code}`)),
        'timeout-callback': () => reject(new Error('Turnstile timed out')),
      })
    })
  } finally {
    if (widgetId) turnstile.remove(widgetId)
    container.style.marginTop = ''
  }
}

const preference = 'synz.analytics'

function savedChoice() {
  try {
    return localStorage.getItem(preference)
  } catch {
    return null
  }
}

export function setupAnalytics(controls: HTMLElement, id: string) {
  const panel = controls.querySelector<HTMLElement>('[role="region"]')!
  const settings = controls.querySelector<HTMLButtonElement>(':scope > button')!
  let enabled = false
  const google = window as Window & { dataLayer?: IArguments[] }
  function gtag(..._args: unknown[]) {
    google.dataLayer ??= []
    google.dataLayer.push(arguments)
  }

  function enable() {
    if (enabled) return
    enabled = true
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied',
    })
    gtag('js', new Date())
    gtag('config', id, { allow_google_signals: false })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.append(script)
  }

  function apply(choice: string | null) {
    panel.hidden = choice === 'yes' || choice === 'no'
    settings.hidden = !panel.hidden
    if (choice === 'yes') enable()
    else if (enabled) {
      enabled = false
      gtag('consent', 'update', { analytics_storage: 'denied' })
      location.reload()
    }
  }

  settings.onclick = () => {
    settings.hidden = true
    panel.hidden = false
    panel.querySelector('button')?.focus()
  }
  panel.querySelectorAll('button').forEach(button => {
    button.onclick = () => {
      const choice = button.value
      try {
        localStorage.setItem(preference, choice)
      } catch {
        // The choice still applies to this page when storage is unavailable.
      }
      apply(choice)
      settings.focus()
    }
  })
  window.addEventListener('storage', event => {
    if (event.key === preference || event.key === null) apply(savedChoice())
  })

  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(savedChoice())
  })

  function track(event: MouseEvent) {
    if (!enabled || !(event.target instanceof Element)) return
    if (event.type === 'auxclick' && event.button !== 1) return
    const target = event.target.closest<HTMLElement>('[data-ga-event]')
    if (!target || target.matches(':disabled')) return
    const { gaEvent, productId, bagType } = target.dataset
    const context = { tool_id: location.pathname.split('/')[2], bag_type: bagType }
    if (gaEvent === 'affiliate_click' && productId) {
      gtag('event', gaEvent, { ...context, product_id: productId, merchant: 'amazon' })
    } else if (gaEvent === 'view_packing_plan' && event.type === 'click') {
      gtag('event', gaEvent, context)
    }
  }
  document.addEventListener('click', track, true)
  document.addEventListener('auxclick', track, true)
  apply(savedChoice())
  controls.hidden = false
}

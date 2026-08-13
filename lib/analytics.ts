export type ConversionEvent =
  | 'cta_click'
  | 'view_pricing'
  | 'select_plan'
  | 'begin_checkout'
  | 'checkout_step'
  | 'sign_up_start'
  | 'sign_up_complete'
  | 'login_click'
  | 'contact_submit'
  | 'ticket_submit'
  | 'whatsapp_click'
  | 'ai_section_engage'

type EventParams = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/** Envia um evento para o GA4. Silencioso quando o gtag ainda nao carregou. */
export function trackEvent(event: ConversionEvent, params: EventParams = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return

  const payload = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined)
  )

  window.gtag('event', event, payload)
}

export function trackCtaClick(label: string, location: string) {
  trackEvent('cta_click', { cta_label: label, cta_location: location })
}

export type ConversionEvent =
  | 'cta_click'
  | 'view_pricing'
  | 'select_plan'
  | 'begin_checkout'
  | 'checkout_step'
  | 'sign_up_start'
  | 'sign_up_complete'
  | 'generate_lead'
  | 'trial_start'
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

const canonicalAliases: Partial<Record<ConversionEvent, ConversionEvent>> = {
  contact_submit: 'generate_lead',
  sign_up_complete: 'trial_start',
}

function sendEvent(event: ConversionEvent, params: EventParams) {
  window.gtag?.('event', event, params)
}

/** Envia um evento para o GA4. Silencioso quando o gtag ainda nao carregou. */
export function trackEvent(event: ConversionEvent, params: EventParams = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return

  const payload = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined)
  )

  sendEvent(event, payload)

  const canonicalEvent = canonicalAliases[event]
  if (canonicalEvent) {
    sendEvent(canonicalEvent, { ...payload, source_event: event })
  }
}

export function trackCtaClick(label: string, location: string) {
  trackEvent('cta_click', { cta_label: label, cta_location: location })
}

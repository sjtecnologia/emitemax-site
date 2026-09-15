'use client'

import { useSyncExternalStore } from 'react'
import Script from 'next/script'

const METRICOOL_SCRIPT_ID = 'metricool-tracker'
const METRICOOL_SCRIPT_SRC = 'https://tracker.metricool.com/resources/be.js'
const METRICOOL_HASH = 'bc914445c5151cd70391e6965ce76bbf'

declare global {
  interface Window {
    beTracker?: {
      t: (options?: Record<string, string>) => void
    }
    __emitemaxMetricoolInitialized?: boolean
  }
}

function isProductionDomain() {
  return process.env.NODE_ENV === 'production' &&
    (window.location.hostname === 'emitemax.com.br' ||
      window.location.hostname === 'www.emitemax.com.br')
}

export default function Metricool() {
  const enabled = useSyncExternalStore(
    () => () => undefined,
    isProductionDomain,
    () => false,
  )

  if (!enabled) return null

  return (
    <Script
      id={METRICOOL_SCRIPT_ID}
      src={METRICOOL_SCRIPT_SRC}
      strategy="afterInteractive"
      onLoad={() => {
        if (!window.__emitemaxMetricoolInitialized && window.beTracker?.t) {
          window.beTracker.t({ hash: METRICOOL_HASH })
          window.__emitemaxMetricoolInitialized = true
        }
      }}
    />
  )
}

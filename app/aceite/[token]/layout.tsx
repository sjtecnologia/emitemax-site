import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aceite de contrato',
  robots: { index: false, follow: false },
}

export default function AceiteLayout({ children }: { children: React.ReactNode }) {
  return children
}

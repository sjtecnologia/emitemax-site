import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tickets',
  description: 'Abertura de ticket de suporte EmiteMax.',
  alternates: {
    canonical: 'https://emitemax.com.br/tickets/',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      'max-image-preview': 'none',
      'max-snippet': 0,
      'max-video-preview': 0,
    },
  },
}

export default function TicketsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

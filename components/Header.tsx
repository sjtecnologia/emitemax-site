'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { mainNav, cta } from '@/lib/site-content'
import { trackCtaClick, trackEvent } from '@/lib/analytics'
import Button from '@/components/ui/Button'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="bg-white border-b border-ink-200 sticky top-0 z-50" role="banner">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center gap-4">
          <Link
            href="/"
            className="flex items-center hover:opacity-80 transition-opacity shrink-0"
            aria-label="Ir para página inicial"
          >
            <Image
              src="/Logonew.svg"
              alt="EmiteMax - Sistema de Emissão de Notas Fiscais"
              width={160}
              height={48}
              priority
              className="h-10 w-auto md:h-12"
            />
          </Link>

          {/* Desktop Menu */}
          <nav
            className="hidden lg:flex items-center gap-1"
            role="navigation"
            aria-label="Menu principal"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-ink-700 hover:text-brand-700 hover:bg-ink-50 rounded-lg transition-colors px-3 py-2 text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <a
              href={cta.login.href}
              className="text-ink-700 hover:text-brand-700 transition-colors px-3 py-2 text-sm font-medium"
              onClick={() => trackEvent('login_click', { location: 'header' })}
            >
              {cta.login.label}
            </a>
            <Button
              href={cta.primary.href}
              onClick={() => trackCtaClick(cta.primary.label, 'header')}
            >
              {cta.primary.label}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-ink-700 p-2 min-w-[44px] min-h-[44px] rounded-lg hover:bg-ink-50"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav
            id="menu-mobile"
            className="lg:hidden mt-3 pt-3 border-t border-ink-200 flex flex-col gap-1"
            aria-label="Menu principal mobile"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="text-ink-700 hover:text-brand-700 hover:bg-ink-50 rounded-lg transition-colors py-3 px-3 font-medium"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={cta.login.href}
              onClick={() => {
                trackEvent('login_click', { location: 'header_mobile' })
                closeMenu()
              }}
              className="text-ink-700 hover:text-brand-700 hover:bg-ink-50 rounded-lg transition-colors py-3 px-3 font-medium"
            >
              {cta.login.label}
            </a>
            <Button
              href={cta.primary.href}
              size="lg"
              className="mt-2 w-full"
              onClick={() => {
                trackCtaClick(cta.primary.label, 'header_mobile')
                closeMenu()
              }}
            >
              {cta.primary.label}
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}

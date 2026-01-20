'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50" role="banner">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity" aria-label="Ir para página inicial">
            <Image 
              src="/Logonew.svg" 
              alt="EmiteMax - Sistema de Emissão de Notas Fiscais" 
              width={160}
              height={48}
              priority
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8" role="navigation" aria-label="Menu principal">
            <Link href="/recursos" className="text-gray-700 hover:text-blue-600 transition py-2">
              Recursos
            </Link>
            <Link href="/precos" className="text-gray-700 hover:text-blue-600 transition py-2">
              Preços
            </Link>
            <Link href="/sobre" className="text-gray-700 hover:text-blue-600 transition py-2">
              Sobre
            </Link>
            <Link href="/tickets" className="text-gray-700 hover:text-blue-600 transition py-2">
              Suporte
            </Link>
            <Link href="/contato" className="text-gray-700 hover:text-blue-600 transition py-2">
              Contato
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://api.emitemax.com.br/auth/login"
              className="text-gray-700 hover:text-blue-600 transition py-2 px-4"
            >
              Entrar
            </a>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 p-2 min-w-[44px] min-h-[44px]"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col space-y-2">
            <Link href="/recursos" className="text-gray-700 hover:text-blue-600 transition py-3 px-4">
              Recursos
            </Link>
            <Link href="/precos" className="text-gray-700 hover:text-blue-600 transition py-3 px-4">
              Preços
            </Link>
            <Link href="/sobre" className="text-gray-700 hover:text-blue-600 transition py-3 px-4">
              Sobre
            </Link>
            <Link href="/tickets" className="text-gray-700 hover:text-blue-600 transition py-3 px-4">
              Suporte
            </Link>
            <Link href="/contato" className="text-gray-700 hover:text-blue-600 transition py-3 px-4">
              Contato
            </Link>
            <a
              href="https://api.emitemax.com.br/auth/login"
              className="text-gray-700 hover:text-blue-600 transition py-3 px-4"
            >
              Entrar
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}

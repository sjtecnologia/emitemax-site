'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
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
          <nav className="hidden md:flex space-x-8">
            <Link href="/recursos" className="text-gray-700 hover:text-blue-600 transition">
              Recursos
            </Link>
            <Link href="/precos" className="text-gray-700 hover:text-blue-600 transition">
              Preços
            </Link>
            <Link href="/sobre" className="text-gray-700 hover:text-blue-600 transition">
              Sobre
            </Link>
            <Link href="/contato" className="text-gray-700 hover:text-blue-600 transition">
              Contato
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://api.emitemax.com.br/auth/login"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Entrar
            </a>
            <Link
              href="/cadastro"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Começar Grátis
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col space-y-4">
            <Link href="/recursos" className="text-gray-700 hover:text-blue-600 transition">
              Recursos
            </Link>
            <Link href="/precos" className="text-gray-700 hover:text-blue-600 transition">
              Preços
            </Link>
            <Link href="/sobre" className="text-gray-700 hover:text-blue-600 transition">
              Sobre
            </Link>
            <Link href="/contato" className="text-gray-700 hover:text-blue-600 transition">
              Contato
            </Link>
            <a
              href="https://api.emitemax.com.br/auth/login"
              className="text-gray-700 hover:text-blue-600 transition"
            >
              Entrar
            </a>
            <Link
              href="/cadastro"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition text-center"
            >
              Começar Grátis
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}

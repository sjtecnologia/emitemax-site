#!/usr/bin/env python3

content = """'use client'

import { Suspense } from 'react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

function SuccessPageContent() {
  const searchParams = useSearchParams()
  const subscription = searchParams.get('subscription')
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    if (subscription === 'success') {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [subscription])

  if (subscription === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <Header />
        
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-16 h-16 text-green-600" />
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                🎉 Assinatura Confirmada!
              </h1>

              <p className="text-xl text-gray-600 mb-8">
                Parabéns! Sua assinatura foi processada com sucesso.
              </p>

              <div className="bg-blue-50 rounded-2xl p-6 mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  O que acontece agora?
                </h2>
                <ul className="text-left space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Enviamos um email de confirmação para você
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Sua conta está sendo ativada no sistema
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Você já pode começar a emitir suas notas fiscais
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    O primeiro pagamento será processado hoje
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <p className="text-gray-600 mb-4">
                  Redirecionando para o sistema em <strong>{countdown}</strong> segundos...
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${(1 - countdown / 10) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="https://app.emitemax.com.br"
                  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Acessar Sistema Agora
                </Link>
                <Link
                  href="/"
                  className="inline-block bg-gray-100 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
                >
                  Voltar ao Início
                </Link>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Precisa de ajuda? Entre em contato:{' '}
                  <a
                    href="mailto:suporte@emitemax.com.br"
                    className="text-blue-600 hover:underline"
                  >
                    suporte@emitemax.com.br
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-16 h-16 text-red-600" />
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Ops! Algo deu errado
            </h1>

            <p className="text-xl text-gray-600 mb-8">
              Não conseguimos processar sua assinatura no momento.
            </p>

            <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Possíveis causas:
              </h2>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-gray-400 mr-2">•</span>
                  Dados do cartão incorretos
                </li>
                <li className="flex items-start">
                  <span className="text-gray-400 mr-2">•</span>
                  Cartão sem limite disponível
                </li>
                <li className="flex items-start">
                  <span className="text-gray-400 mr-2">•</span>
                  Erro temporário do sistema de pagamento
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/precos"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Tentar Novamente
              </Link>
              <Link
                href="/contato"
                className="inline-block bg-gray-100 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
              >
                Falar com Suporte
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
      <SuccessPageContent />
    </Suspense>
  )
}
"""

with open('/Users/renato/Documents/Developement/emitemax-site/app/sucesso/page.tsx', 'w') as f:
    f.write(content)

print('✅ Arquivo sucesso/page.tsx corrigido com Suspense!')

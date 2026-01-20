'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PaymentModal from '@/components/PaymentModal'
import type { PlanoInfo } from '@/types/payment'

const planos: PlanoInfo[] = [
  {
    id: 'plano-basico',
    mercadopagoId: '115c4045b64e4ab2babd3484200829a2',
    nome: 'Pacote Básico',
    preco: 60,
    periodo: 'mês',
    descricao: 'Ideal para pequenas empresas',
    limite: '50 NFe/mês',
    usuarios: '1 usuário',
    empresas: '1 empresa',
    recursos: [
      'Emissão de NFe',
      'Emissão de NFCe',
      'Envio por email',
      'Suporte on line',
      '🤖 IA Sugestão de NCM',
      '💼 Cálculo IBS/CBS (CRT=3)',
    ],
    popular: false,
  },
  {
    id: 'plano-intermediario',
    mercadopagoId: 'efe91d3117d5469eae8785352b20bb8f',
    nome: 'Pacote Intermediário',
    preco: 70,
    periodo: 'mês',
    descricao: 'Para pequenas empresas',
    limite: '100 NFe/mês',
    usuarios: '2 usuários',
    empresas: '2 empresas',
    recursos: [
      'Emissão de NFe',
      'Emissão de NFCe',
      'Envio por email',
      'Suporte on line',
      '🤖 IA Sugestão de NCM',
      '💼 Cálculo IBS/CBS (CRT=3)',
    ],
    popular: false,
  },
  {
    id: 'plano-profissional',
    mercadopagoId: '8abddc26257b4eb7b9ea3c899d9fe71c',
    nome: 'Pacote Profissional',
    preco: 80,
    periodo: 'mês',
    descricao: 'Para empresas em crescimento',
    limite: '250 NFe/mês',
    usuarios: '3 usuários',
    empresas: '3 empresas',
    recursos: [
      'Emissão de NFe',
      'Emissão de NFCe',
      'Envio por email',
      'Suporte on line',
      '🤖 IA Sugestão de NCM',
      '💼 Cálculo IBS/CBS (CRT=3)',
    ],
    popular: true,
  },
  {
    id: 'plano-empresarial',
    mercadopagoId: '9b48fceb1f7c40b1b41f664d0544bb27',
    nome: 'Pacote Empresarial',
    preco: 140,
    periodo: 'mês',
    descricao: 'Para médias empresas',
    limite: '500 NFe/mês',
    usuarios: '5 usuários',
    empresas: '5 empresas',
    recursos: [
      'Emissão de NFe',
      'Emissão de NFCe',
      'Envio por email',
      'Suporte on line',
      '🤖 IA Sugestão de NCM',
      '💼 Cálculo IBS/CBS (CRT=3)',
    ],
    popular: false,
  },
  {
    id: 'plano-ilimitado',
    mercadopagoId: '92a3a3184d8b4469abcef3f82aa392e5',
    nome: 'Pacote Ilimitado',
    preco: 300,
    periodo: 'mês',
    descricao: 'Solução completa',
    limite: 'NFe Ilimitadas',
    usuarios: '10+ usuários',
    empresas: 'Ilimitadas',
    recursos: [
      'Emissão de NFe',
      'Emissão de NFCe',
      'Envio por email',
      'Suporte on line',
      '🤖 IA Sugestão de NCM',
      '💼 Cálculo IBS/CBS (CRT=3)',
    ],
    popular: false,
  },
]

export default function Precos() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [selectedPlano, setSelectedPlano] = useState<PlanoInfo | null>(null)

  const handleAssinaturaClick = (plano: PlanoInfo) => {
    setSelectedPlano(plano)
    setIsCheckoutOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Escolha o plano ideal para sua empresa
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transparência total. Sem taxas ocultas. Cancele quando quiser.
          </p>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
            {planos.map((plano, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg p-8 relative ${
                  plano.popular ? 'ring-4 ring-blue-500 transform scale-105' : ''
                }`}
              >
                {plano.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Mais Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plano.nome}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plano.descricao}</p>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-blue-600">R$ {plano.preco}</span>
                    <span className="text-gray-600">/{plano.periodo}</span>
                  </div>
                  <p className="text-sm text-gray-600 font-semibold">{plano.limite}</p>
                  <p className="text-sm text-gray-600">{plano.usuarios}</p>
                  <p className="text-sm text-gray-600">{plano.empresas}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plano.recursos.map((recurso, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{recurso}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleAssinaturaClick(plano)}
                  className={`block w-full text-center py-3 rounded-lg font-semibold transition ${
                    plano.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Assinar Agora
                </button>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Plano Avulso</h2>
              <p className="text-xl text-gray-600 mb-6">
                Precisa emitir poucas notas? Pague apenas pelo que usar!
              </p>
              <div className="flex items-center justify-center gap-4 mb-6">
                <div>
                  <p className="text-4xl font-bold text-purple-600">R$ 0</p>
                  <p className="text-gray-600">mensalidade</p>
                </div>
                <div className="text-3xl text-gray-400">+</div>
                <div>
                  <p className="text-4xl font-bold text-blue-600">R$ 2,00</p>
                  <p className="text-gray-600">por NFe emitida</p>
                </div>
              </div>
              <ul className="text-left max-w-md mx-auto space-y-2 mb-6">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Sem limite de notas</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Pague apenas pelo que usar</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Ideal para quem emite poucas NFes</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Todos os recursos essenciais inclusos</span>
                </li>
              </ul>
              <Link
                href="/cadastro"
                className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition"
              >
                Começar com Plano Avulso
              </Link>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Precisa de um plano personalizado para sua empresa?
            </p>
            <Link
              href="/contato"
              className="inline-block text-blue-600 hover:text-blue-700 font-semibold"
            >
              Entre em contato conosco →
            </Link>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {selectedPlano && (
        <PaymentModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          plano={selectedPlano}
        />
      )}

      <Footer />
    </div>
  )
}

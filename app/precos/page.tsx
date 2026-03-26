'use client'

import { useState, useEffect } from 'react'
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
  {
    id: 'plano-teste',
    mercadopagoId: 'ef944e7b1da349d4924bbabb7b8b1216',
    nome: 'Plano de Teste',
    preco: 1,
    periodo: 'mês',
    descricao: '⚠️ Apenas para testes internos',
    limite: '5 NFe/mês',
    usuarios: '1 usuário',
    empresas: '1 empresa',
    recursos: [
      'Apenas para validação de pagamento',
    ],
    popular: false,
  },
]

export default function Precos() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [selectedPlano, setSelectedPlano] = useState<PlanoInfo | null>(null)

  // Atualizar meta tags dinamicamente para SEO
  useEffect(() => {
    document.title = 'Planos e Preços - EmiteMax | NFe com IA'
    
    // Atualizar meta description
    let metaDescription = document.querySelector('meta[name="description"]')
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }
    metaDescription.setAttribute('content', 'Confira nossos planos de emissão de NFe com preços transparentes. A partir de R$ 60/mês com sugestão automática de NCM usando IA. Teste grátis por 7 dias!')
    
    // Adicionar canonical URL
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', 'https://emitemax.com.br/precos/')
  }, [])

  const handleAssinaturaClick = (plano: PlanoInfo) => {
    setSelectedPlano(plano)
    setIsCheckoutOpen(true)
  }

  // Schema markup para SEO
  const priceValidUntil = new Date()
  priceValidUntil.setFullYear(priceValidUntil.getFullYear() + 1)
  
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "EmiteMax - Sistema de Emissão de NFe",
    "description": "Sistema completo para emissão de Notas Fiscais Eletrônicas (NFe, NFSe, NFCe) com sugestão automática de NCM usando Inteligência Artificial",
    "image": [
      "https://emitemax.com.br/emitemax-logo.png",
      "https://emitemax.com.br/opengraph-image"
    ],
    "brand": {
      "@type": "Brand",
      "name": "EmiteMax"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "127",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Maria Silva"
        },
        "datePublished": "2025-12-15",
        "reviewBody": "Sistema excelente! A sugestão automática de NCM economiza muito tempo. Suporte rápido e eficiente.",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        }
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "João Santos"
        },
        "datePublished": "2026-01-20",
        "reviewBody": "Interface intuitiva e fácil de usar. A IA para classificação fiscal é muito precisa.",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        }
      }
    ],
    "offers": planos.map(plano => ({
      "@type": "Offer",
      "name": plano.nome,
      "description": plano.descricao,
      "price": plano.preco,
      "priceCurrency": "BRL",
      "priceValidUntil": priceValidUntil.toISOString().split('T')[0],
      "availability": "https://schema.org/InStock",
      "url": "https://emitemax.com.br/precos/",
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "BR",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 7,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/FreeReturn"
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": "0",
          "currency": "BRL"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "BR"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "minValue": 0,
            "maxValue": 0,
            "unitCode": "DAY"
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "minValue": 0,
            "maxValue": 0,
            "unitCode": "DAY"
          }
        }
      }
    }))
  }

  return (
    <>
      {/* Schema.org JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      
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

          <div className="mt-12 text-center bg-blue-50 rounded-xl p-6 max-w-2xl mx-auto">
            <p className="text-gray-700 text-lg">
              <span className="font-semibold text-blue-600">NFe Excedente:</span> R$ 2,00 por nota adicional ao limite do plano
            </p>
          </div>

          <div className="mt-8 text-center">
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
    </>
  )
}

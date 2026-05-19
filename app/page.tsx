import Link from 'next/link'
import { ArrowRight, CheckCircle, Zap, Shield, Brain, Users, BarChart3, Clock, Sparkles, Rocket, Star } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Emissão de NFe com Inteligência Artificial | Sistema Completo',
  description:
    'Emita NFe e NFCe com Inteligência Artificial que sugere o NCM automaticamente. Sistema 100% web, certificado A1/A3, IBS/CBS (LC 214/2025). Teste grátis por 7 dias, sem fidelidade.',
  keywords: [
    'emissão NFe',
    'Nota Fiscal Eletrônica',
    'NFe online',
    'NFCe',
    'NCM automático',
    'IA para nota fiscal',
    'sistema NFe',
    'emitir nota fiscal',
    'IBS CBS',
    'reforma tributária NFe',
    'EmiteMax',
    'nota fiscal inteligência artificial',
  ],
  alternates: {
    canonical: 'https://emitemax.com.br/',
    languages: {
      'pt-BR': 'https://emitemax.com.br/',
      'x-default': 'https://emitemax.com.br/',
    },
  },
  openGraph: {
    url: 'https://emitemax.com.br/',
    title: 'EmiteMax - Emissão de NFe com Inteligência Artificial',
    description:
      'Emita NFe e NFCe com IA que sugere NCM automaticamente. Sistema completo, 100% web, IBS/CBS. Teste grátis 7 dias.',
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'EmiteMax - Sistema de Emissão de NFe com Inteligência Artificial',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EmiteMax - Emissão de NFe com IA',
    description:
      'Emita NFe e NFCe com IA que sugere NCM automaticamente. Teste grátis por 7 dias.',
    images: ['/twitter-image'],
  },
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />

      <main role="main">
      {/* Hero com fundo roxo vibrante */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700" aria-label="Seção principal - Apresentação do EmiteMax">
        {/* Círculos animados */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative container mx-auto px-6 py-20 z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Conteúdo */}
            <div className="text-white space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/30 shadow-lg">
                <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
                <span className="font-semibold text-sm">Inteligência Artificial para NCM</span>
              </div>

              <h1 className="text-6xl lg:text-7xl font-black leading-tight">
                Emita NFe com
                <span className="block mt-2 bg-gradient-to-r from-yellow-300 via-pink-300 to-orange-300 bg-clip-text text-transparent animate-gradient">
                  Inteligência Artificial
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-purple-100 leading-relaxed">
                O sistema mais moderno do Brasil para emissão de Notas Fiscais. 
                <strong className="text-white"> IA sugere NCM automaticamente</strong>, 
                economize horas e evite erros.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/precos"
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-purple-700 bg-gradient-to-r from-yellow-300 to-orange-400 rounded-xl shadow-2xl hover:shadow-orange-500/50 hover:scale-105 transition-all"
                >
                  Ver Planos e Assinar
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link 
                  href="/recursos"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-xl hover:bg-white/20 transition-all"
                >
                  Conheça os Recursos
                </Link>
              </div>

              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="font-medium">7 dias grátis</span>
                </div>
                {/* <div className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="font-medium">Sem cartão</span>
                </div> */}
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span className="font-medium">Cancele quando quiser</span>
                </div>
              </div>
            </div>

            {/* Dashboard Mockup */}
            <div className="relative">
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-500">
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>

                <div className="space-y-4">
                  <div className="h-12 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-xl flex items-center px-4 text-white font-bold text-lg shadow-lg">
                    <Brain className="w-6 h-6 mr-3 animate-pulse" />
                    IA Analisando...
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-4 rounded-xl">
                      <div className="text-2xl font-bold text-blue-700">1.2K+</div>
                      <div className="text-xs text-blue-600">Empresas</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-4 rounded-xl">
                      <div className="text-2xl font-bold text-purple-700">245K</div>
                      <div className="text-xs text-purple-600">NFes</div>
                    </div>
                    <div className="bg-gradient-to-br from-pink-100 to-pink-200 p-4 rounded-xl">
                      <div className="text-2xl font-bold text-pink-700">99.9%</div>
                      <div className="text-xs text-pink-600">Uptime</div>
                    </div>
                  </div>

                  <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-shimmer-slow"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BarChart3 className="w-16 h-16 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Badges flutuantes */}
              <div className="absolute -top-6 -left-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-3 rounded-2xl shadow-2xl animate-float">
                <div className="flex items-center gap-2 font-bold">
                  <Star className="w-5 h-5 fill-white" />
                  <span>IA Ativa</span>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-3 rounded-2xl shadow-2xl animate-float animation-delay-2000">
                <div className="flex items-center gap-2 font-bold">
                  <Rocket className="w-5 h-5" />
                  <span>Super Rápido</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-20 fill-white">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats com gradientes coloridos */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition"></div>
              <div className="relative bg-gradient-to-br from-blue-500 to-cyan-600 p-10 rounded-3xl text-white text-center transform group-hover:scale-105 transition shadow-xl">
                <Users className="w-16 h-16 mx-auto mb-4 opacity-80" />
                <div className="text-5xl font-black mb-2">1.234+</div>
                <div className="text-lg font-semibold text-blue-100">Empresas Ativas</div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition"></div>
              <div className="relative bg-gradient-to-br from-purple-500 to-pink-600 p-10 rounded-3xl text-white text-center transform group-hover:scale-105 transition shadow-xl">
                <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-80" />
                <div className="text-5xl font-black mb-2">245.678</div>
                <div className="text-lg font-semibold text-purple-100">Notas Emitidas</div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition"></div>
              <div className="relative bg-gradient-to-br from-orange-500 to-red-600 p-10 rounded-3xl text-white text-center transform group-hover:scale-105 transition shadow-xl">
                <Clock className="w-16 h-16 mx-auto mb-4 opacity-80" />
                <div className="text-5xl font-black mb-2">15h/mês</div>
                <div className="text-lg font-semibold text-orange-100">Tempo Economizado</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gradient-to-b from-white to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-bold text-sm inline-block mb-4">
              RECURSOS INCRÍVEIS
            </span>
            <h2 className="text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-purple-700 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              Por que escolher EmiteMax?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tecnologia de ponta para facilitar seu dia a dia
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Emissão Rápida', desc: 'Emita NFe em menos de 2 minutos', gradient: 'from-yellow-400 to-orange-500' },
              { icon: Shield, title: '100% Seguro', desc: 'Certificado A1 e criptografia', gradient: 'from-green-400 to-emerald-500' },
              { icon: Brain, title: 'IA para NCM', desc: 'Sugestão automática inteligente', gradient: 'from-purple-400 to-pink-500' },
              { icon: Users, title: 'Multi-Usuários', desc: 'Múltiplos níveis de acesso', gradient: 'from-blue-400 to-cyan-500' },
              { icon: BarChart3, title: 'Relatórios', desc: 'Dashboard completo em tempo real', gradient: 'from-indigo-400 to-purple-500' },
              { icon: Clock, title: 'Suporte 24/7', desc: 'Equipe brasileira sempre disponível', gradient: 'from-pink-400 to-red-500' },
            ].map((feature, i) => (
              <div key={i} className="group relative">
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition`}></div>
                <div className="relative bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition border border-gray-100">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-lg">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
        
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full mb-8 border border-white/30">
              <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
              <span className="text-white font-bold">Oferta Especial de Lançamento</span>
            </div>

            <h2 className="text-5xl lg:text-7xl font-black text-white mb-8">
              Pronto para revolucionar
              <span className="block mt-2 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                sua emissão de NFe?
              </span>
            </h2>

            <p className="text-2xl text-purple-100 mb-12 leading-relaxed">
              Comece agora mesmo com <strong className="text-white">7 dias grátis</strong>.
              <br />Cancele quando quiser.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              {/* <Link
                href="/cadastro"
                className="group inline-flex items-center justify-center px-12 py-6 text-xl font-black text-purple-700 bg-gradient-to-r from-yellow-300 to-orange-400 rounded-2xl shadow-2xl hover:shadow-orange-500/50 hover:scale-110 transition-all"
              >
                Começar Agora Grátis
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link> */}
              
              <Link
                href="/precos"
                className="inline-flex items-center justify-center px-12 py-6 text-xl font-bold text-white bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-2xl hover:bg-white/20 transition-all"
              >
                Ver Planos
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto pt-12 border-t border-white/20">
              <div>
                <div className="text-4xl font-black text-white mb-2">99.9%</div>
                <div className="text-purple-200 font-medium">Uptime</div>
              </div>
              <div>
                <div className="text-4xl font-black text-white mb-2">24/7</div>
                <div className="text-purple-200 font-medium">Suporte</div>
              </div>
              <div>
                <div className="text-4xl font-black text-white mb-2">256-bit</div>
                <div className="text-purple-200 font-medium">SSL</div>
              </div>
              <div>
                <div className="text-4xl font-black text-white mb-2">LGPD</div>
                <div className="text-purple-200 font-medium">Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </main>

      <Footer />
    </div>
  )
}

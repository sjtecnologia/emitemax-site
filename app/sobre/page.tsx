import Header from '@/components/Header'
import Footer from '@/components/Footer'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import { CalendarDays, Award, Code, TrendingUp, Shield, Zap, HeartHandshake, Target } from 'lucide-react'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sobre o EmiteMax | História e Missão',
  description:
    'Conheça o EmiteMax: parceria entre um escritório contábil com 70+ anos de tradição e especialistas em desenvolvimento de sistemas. Missão de simplificar a emissão de NFe no Brasil.',
  keywords: [
    'sobre EmiteMax',
    'história EmiteMax',
    'quem somos',
    'empresa NFe',
    'sistema fiscal brasileiro',
    'missão EmiteMax',
    'equipe EmiteMax',
  ],
  alternates: {
    canonical: 'https://emitemax.com.br/sobre/',
    languages: {
      'pt-BR': 'https://emitemax.com.br/sobre/',
      'x-default': 'https://emitemax.com.br/sobre/',
    },
  },
  openGraph: {
    url: 'https://emitemax.com.br/sobre/',
    title: 'Sobre o EmiteMax | História e Missão',
    description:
      'Conheça o EmiteMax: parceria entre tradição contábil de 70+ anos e expertise em desenvolvimento de sistemas para emissão de NFe com IA.',
    images: [{
      url: '/opengraph-image',
      width: 1200,
      height: 630,
      alt: 'Sobre o EmiteMax',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sobre o EmiteMax | História e Missão',
    description:
      'Parceria entre tradição contábil de 70+ anos e inovação tecnológica para emissão de NFe com IA.',
    images: ['/twitter-image'],
  },
}

export default function Sobre() {
  return (
    <div className="min-h-screen bg-gray-50">
      <BreadcrumbJsonLd items={[{ name: 'Sobre', url: 'https://emitemax.com.br/sobre/' }]} />
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Sobre o EmiteMax
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Uma parceria sólida entre tradição contábil e inovação tecnológica, 
              criando as melhores soluções para emissão de notas fiscais.
            </p>
          </div>
        </div>
      </div>

      {/* Nossa História */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Nossa História
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  O Sistema <strong>EmiteMax</strong> nasceu de uma parceria estratégica entre 
                  um dos mais conceituados escritórios de contabilidade do estado de São Paulo, 
                  com mais de <strong>70 anos de tradição</strong>, e nossa empresa especializada 
                  em desenvolvimento de sistemas.
                </p>
                <p>
                  Com mais de <strong>30 anos de experiência</strong> em desenvolvimento de 
                  sistemas e aplicativos móveis, nossa equipe de profissionais altamente 
                  qualificados uniu forças com a expertise contábil e fiscal do escritório 
                  parceiro para criar uma solução completa e moderna.
                </p>
                <p>
                  Essa combinação única de <strong>conhecimento contábil profundo</strong> e 
                  <strong> excelência tecnológica</strong> resultou no EmiteMax: um sistema que 
                  entende as reais necessidades dos contadores e empresários brasileiros.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-xl p-6 text-center">
                <Award className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-blue-600 mb-2">70+</div>
                <div className="text-gray-700 font-medium">Anos de Tradição Contábil</div>
              </div>
              <div className="bg-purple-50 rounded-xl p-6 text-center">
                <Code className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-purple-600 mb-2">30+</div>
                <div className="text-gray-700 font-medium">Anos em Desenvolvimento</div>
              </div>
              <div className="bg-green-50 rounded-xl p-6 text-center">
                <CalendarDays className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-green-600 mb-2">2026</div>
                <div className="text-gray-700 font-medium">Ano de lançamento do EmiteMax</div>
              </div>
              <div className="bg-orange-50 rounded-xl p-6 text-center">
                <TrendingUp className="w-12 h-12 text-orange-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-orange-600 mb-2">99.9%</div>
                <div className="text-gray-700 font-medium">Disponibilidade</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sobre o Sistema EmiteMax */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              O Sistema EmiteMax
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Uma plataforma completa e moderna para emissão de notas fiscais eletrônicas, 
              desenvolvida com as mais recentes tecnologias e em conformidade com todas 
              as exigências da legislação brasileira.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Rápido e Intuitivo</h3>
              <p className="text-gray-600 leading-relaxed">
                Interface moderna e fácil de usar, permitindo emissão de notas fiscais 
                em poucos cliques. Economize tempo e aumente sua produtividade.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Proteção de dados</h3>
              <p className="text-gray-600 leading-relaxed">
                Conexões protegidas, controle de acesso e cuidados específicos no tratamento
                de dados e certificados digitais.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sempre Atualizado</h3>
              <p className="text-gray-600 leading-relaxed">
                Sistema constantemente atualizado com as últimas mudanças da legislação 
                fiscal, incluindo as novas regras de IBS e CBS (LC 214/2025).
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Principais Funcionalidades</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">NFe e NFCe</h4>
                  <p className="text-gray-600 text-sm">
                    Emissão completa de Notas Fiscais Eletrônicas (modelo 55) e Notas Fiscais 
                    de Consumidor Eletrônicas (modelo 65)
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Sugestão NCM por IA</h4>
                  <p className="text-gray-600 text-sm">
                    A inteligência artificial analisa a descrição do produto e sugere um código
                    NCM provável para revisão do usuário
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Cálculo IBS e CBS</h4>
                  <p className="text-gray-600 text-sm">
                    Cálculo automático dos novos tributos IBS e CBS conforme Lei Complementar 
                    214/2025 (CRT 3)
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Certificados A1 e A3</h4>
                  <p className="text-gray-600 text-sm">
                    Suporte completo para certificados digitais tipo A1 (arquivo) e A3 
                    (cartão/token)
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Envio Automático por Email</h4>
                  <p className="text-gray-600 text-sm">
                    XML e DANFE enviados automaticamente para os destinatários após autorização 
                    da SEFAZ
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Armazenamento Seguro</h4>
                  <p className="text-gray-600 text-sm">
                    Todos os XMLs e DANFEs armazenados de forma segura e acessíveis a qualquer 
                    momento
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Suporte Especializado</h4>
                  <p className="text-gray-600 text-sm">
                    Equipe de suporte com conhecimento técnico e contábil para auxiliar em 
                    todas as suas dúvidas
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">API de Integração</h4>
                  <p className="text-gray-600 text-sm">
                    Integre facilmente com seu ERP ou sistema de gestão através de nossa API 
                    completa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Missão, Visão, Valores */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Missão</h3>
              <p className="text-gray-600 leading-relaxed">
                Simplificar a emissão de notas fiscais eletrônicas através de tecnologia 
                de ponta, aliada ao conhecimento contábil especializado, proporcionando 
                segurança e eficiência aos nossos clientes.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Visão</h3>
              <p className="text-gray-600 leading-relaxed">
                Ser a plataforma de emissão de notas fiscais mais confiável e inovadora 
                do Brasil, reconhecida pela excelência no atendimento e constante evolução 
                tecnológica.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeartHandshake className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Valores</h3>
              <ul className="text-gray-600 leading-relaxed space-y-2">
                <li>• Inovação constante</li>
                <li>• Segurança e confiabilidade</li>
                <li>• Transparência</li>
                <li>• Atendimento humanizado</li>
                <li>• Compromisso com resultados</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Diferenciais */}
      <div className="py-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Por Que Escolher o EmiteMax?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              A combinação perfeita entre tradição contábil e inovação tecnológica
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">70+</div>
              <div className="text-blue-100">Anos de experiência contábil do escritório parceiro</div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">30+</div>
              <div className="text-blue-100">Anos de expertise em desenvolvimento de sistemas</div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Sistema disponível para emissão de notas</div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">A1/A3</div>
              <div className="text-blue-100">Compatibilidade com certificados digitais</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Final */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Pronto para Começar?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Conheça o EmiteMax e avalie durante 7 dias se a plataforma atende à rotina
            fiscal e operacional da sua empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/cadastro"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Criar Conta Grátis
            </a>
            <a
              href="/contato"
              className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

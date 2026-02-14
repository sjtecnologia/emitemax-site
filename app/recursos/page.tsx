import { Check, Zap, Shield, BarChart, Clock, Smartphone, Cloud, HeadphonesIcon } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Recursos',
  description:
    'Conheça todos os recursos do EmiteMax: emissão rápida de NFe, segurança total, IA para NCM, relatórios completos, multi-empresas e suporte 24/7.',
  alternates: {
    canonical: '/recursos/',
  },
  openGraph: {
    url: '/recursos/',
    title: 'Recursos | EmiteMax',
    description:
      'Conheça todos os recursos do EmiteMax: emissão rápida de NFe, segurança total, IA para NCM, relatórios completos e muito mais.',
  },
}

const recursos = [
  {
    icon: Zap,
    titulo: 'Emissão Rápida',
    descricao: 'Emita NFe e NFCe em segundos com nossa interface intuitiva e otimizada',
    detalhes: [
      'Interface simplificada',
      'Preenchimento automático de dados',
      'Validação em tempo real',
      'Envio automático à SEFAZ'
    ]
  },
  {
    icon: Shield,
    titulo: 'Segurança Total',
    descricao: 'Seus dados e certificados digitais protegidos com criptografia de ponta',
    detalhes: [
      'Criptografia SSL/TLS',
      'Backup automático diário',
      'Conformidade com LGPD',
      'Certificado A1 seguro'
    ]
  },
  {
    icon: BarChart,
    titulo: 'Relatórios Completos',
    descricao: 'Acompanhe suas emissões com dashboards e relatórios detalhados',
    detalhes: [
      'Dashboard em tempo real',
      'Relatórios personalizáveis',
      'Exportação para Excel/PDF',
      'Gráficos e estatísticas'
    ]
  },
  {
    icon: Clock,
    titulo: 'Disponível 24/7',
    descricao: 'Acesse o sistema de qualquer lugar, a qualquer hora',
    detalhes: [
      '99,9% de disponibilidade',
      'Acesso via navegador',
      'Sem necessidade de instalação',
      'Atualizações automáticas'
    ]
  },
  {
    icon: Smartphone,
    titulo: 'Responsivo',
    descricao: 'Funciona perfeitamente em desktop, tablet e smartphone',
    detalhes: [
      'Design responsivo',
      'Otimizado para mobile',
      'Apps nativos em breve',
      'Sincronização em tempo real'
    ]
  },
  {
    icon: Cloud,
    titulo: 'Na Nuvem',
    descricao: 'Toda infraestrutura gerenciada para você não se preocupar com nada',
    detalhes: [
      'Infraestrutura AWS',
      'Backup redundante',
      'Alta disponibilidade',
      'Escalabilidade automática'
    ]
  },
  {
    icon: HeadphonesIcon,
    titulo: 'Suporte Especializado',
    descricao: 'Equipe preparada para te ajudar sempre que precisar',
    detalhes: [
      'Suporte por email e chat',
      'Base de conhecimento completa',
      'Onboarding personalizado'
    ]
  },
  {
    icon: Check,
    titulo: 'IA & Automação',
    descricao: 'Inteligência artificial para facilitar sua rotina fiscal',
    detalhes: [
      '🤖 Sugestão automática de NCM',
      '💼 Cálculo IBS/CBS (CRT=3)',
      'Preenchimento inteligente',
      'Detecção de erros'
    ]
  }
]

export default function Recursos() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Recursos Poderosos para Sua Empresa
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tudo que você precisa para emitir notas fiscais com agilidade, segurança e conformidade total
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
            {recursos.map((recurso, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <recurso.icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{recurso.titulo}</h3>
                <p className="text-gray-600 mb-4">{recurso.descricao}</p>
                <ul className="space-y-2">
                  {recurso.detalhes.map((detalhe, i) => (
                    <li key={i} className="flex items-start text-sm">
                      <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{detalhe}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Pronto para transformar sua emissão de notas?</h2>
            <p className="text-xl mb-8 opacity-90">Escolha seu plano e comece hoje mesmo</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/precos" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Ver Planos e Assinar
              </Link>
              <Link href="/contato" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
                Falar com Especialista
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

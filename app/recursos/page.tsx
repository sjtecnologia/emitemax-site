import { Check, Zap, BarChart, Clock, Package, Wallet, Sparkles, Users } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

const recursos = [
  {
    icon: Zap,
    titulo: 'Emissão de NF-e e NFC-e',
    descricao: 'Emita documentos fiscais de produtos em um sistema acessível pelo navegador',
    detalhes: [
      'Interface simplificada',
      'Cadastro de clientes e produtos',
      'Transmissão para a SEFAZ',
      'Histórico de XML e DANFE'
    ]
  },
  {
    icon: Package,
    titulo: 'Controle de estoque',
    descricao: 'Acompanhe produtos, entradas, saídas e saldo',
    detalhes: [
      'Cadastro de produtos',
      'Entradas e saídas',
      'Saldo atual',
      'Histórico de movimentações'
    ]
  },
  {
    icon: BarChart,
    titulo: 'Relatórios e histórico',
    descricao: 'Consulte documentos e movimentações registradas por período',
    detalhes: [
      'Dashboard em tempo real',
      'Histórico de emissões',
      'Movimentações de estoque',
      'Registros do fluxo de caixa'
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
    icon: Wallet,
    titulo: 'Fluxo de caixa',
    descricao: 'Registre receitas e despesas e acompanhe o saldo',
    detalhes: [
      'Entradas e saídas',
      'Categorias financeiras',
      'Consulta por período',
      'Visão do saldo'
    ]
  },
  {
    icon: Users,
    titulo: 'Multiempresa e multiusuário',
    descricao: 'Administre CNPJs e acessos conforme os limites do plano',
    detalhes: [
      'Mais de uma empresa',
      'Acessos individuais',
      'Perfis de permissão',
      'Alternância entre empresas'
    ]
  },
  {
    icon: Sparkles,
    titulo: 'Apoio com inteligência artificial',
    descricao: 'Sugestões fiscais e conteúdo comercial sujeitos à revisão',
    detalhes: [
      'Sugestão de NCM',
      'Sugestão de CFOP',
      'Assistente fiscal',
      'Textos para anúncios e WhatsApp'
    ]
  },
  {
    icon: Check,
    titulo: 'IBS e CBS',
    descricao: 'Apoio ao cálculo dos novos tributos nas situações implementadas',
    detalhes: [
      'Cálculo para CRT 3',
      'Regras da LC 214/2025',
      'Campos integrados à emissão',
      'Revisão antes da transmissão'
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
              Recursos do EmiteMax
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Emissão fiscal, estoque, fluxo de caixa e inteligência artificial para pequenas empresas.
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

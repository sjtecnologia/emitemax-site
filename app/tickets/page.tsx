'use client'

import { useState } from 'react'
import { Send, MessageSquare, User, Mail, FileText } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { trackEvent } from '@/lib/analytics'

export default function SistemaTickets() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: 'suporte-tecnico',
    priority: 'normal',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const response = await fetch('/api/tickets/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          createdAt: new Date().toISOString(),
          status: 'open',
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Erro ao criar ticket')
      }

      setSuccess(true)
      trackEvent('ticket_submit', { category: formData.category, priority: formData.priority })
      setFormData({
        name: '',
        email: '',
        subject: '',
        category: 'suporte-tecnico',
        priority: 'normal',
        message: '',
      })

      // Resetar sucesso após 5 segundos
      setTimeout(() => setSuccess(false), 5000)

    } catch (err: any) {
      console.error('Erro ao criar ticket:', err)
      setError(err.message || 'Erro ao enviar ticket. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Cabeçalho */}
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Sistema de Tickets
            </h1>
            <p className="text-lg text-gray-600">
              Precisa de ajuda? Abra um ticket e nossa equipe responderá em breve.
            </p>
          </div>

          {/* Formulário */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Nome */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  Nome Completo *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Seu nome completo"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="seu@email.com"
                />
              </div>

              {/* Assunto */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  Assunto *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Resuma sua dúvida ou problema"
                />
              </div>

              {/* Categoria e Prioridade */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Categoria *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  >
                    <option value="suporte-tecnico">Suporte Técnico</option>
                    <option value="duvida-plano">Dúvida sobre Planos</option>
                    <option value="problema-pagamento">Problema com Pagamento</option>
                    <option value="sugestao">Sugestão</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Prioridade
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  >
                    <option value="baixa">Baixa</option>
                    <option value="normal">Normal</option>
                    <option value="alta">Alta</option>
                    <option value="urgente">Urgente</option>
                  </select>
                </div>
              </div>

              {/* Mensagem */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mensagem *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                  placeholder="Descreva sua dúvida ou problema em detalhes..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  Forneça o máximo de detalhes possível para que possamos ajudá-lo melhor.
                </p>
              </div>

              {/* Mensagens de Sucesso/Erro */}
              {success && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">
                    ✅ Ticket criado com sucesso! Nossa equipe responderá em breve no email informado.
                  </p>
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 font-medium">
                    ❌ {error}
                  </p>
                </div>
              )}

              {/* Botão Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar Ticket
                  </>
                )}
              </button>
            </form>

            {/* Informações Adicionais */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="font-bold text-gray-900 mb-3">📞 Outros Canais de Atendimento</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>📧 <strong>Email:</strong> suporte@emitemax.com.br</p>
                <p>📱 <strong>WhatsApp:</strong> (17) 99752-6150</p>
                <p>⏰ <strong>Horário:</strong> Segunda a Sexta, 8h às 17h</p>
              </div>
            </div>
          </div>

          {/* Tempo de Resposta */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-center">
              <p className="text-blue-900 font-bold text-lg">Até 48h</p>
              <p className="text-blue-700 text-sm">Planos Básico a Profissional</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 text-center">
              <p className="text-purple-900 font-bold text-lg">Até 24h</p>
              <p className="text-purple-700 text-sm">Plano Empresarial</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-100 text-center">
              <p className="text-green-900 font-bold text-lg">Até 12h</p>
              <p className="text-green-700 text-sm">Plano Ilimitado</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

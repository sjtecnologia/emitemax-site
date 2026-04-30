'use client'

import { useState, useEffect } from 'react'
import { X, Lock, ExternalLink, FileText, ChevronDown, ChevronUp, Check } from 'lucide-react'
// Force HMR update
import type { PlanoInfo, CheckoutFormData } from '@/types/payment'
import ReactMarkdown from 'react-markdown' // We might need to install this or just render plain text with whitespace/css

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  plano: PlanoInfo
}

export default function PaymentModal({ isOpen, onClose, plano }: CheckoutModalProps) {
  const [step, setStep] = useState(1) // 1: Dados pessoais, 2: Endereço, 3: Contrato, 4: Confirmação
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [termsAccepted, setTermsAccepted] = useState(false)
  
  const [contractText, setContractText] = useState('')
  const [summaryText, setSummaryText] = useState('')
  const [showFullContract, setShowFullContract] = useState(false)

  useEffect(() => {
    if (isOpen) {
      // Fetch contract texts
      fetch('/contrato.md').then(res => res.text()).then(text => setContractText(text))
      fetch('/resumo-contrato.md').then(res => res.text()).then(text => setSummaryText(text))
    }
  }, [isOpen])

  // Função para substituir placeholders no contrato com dados do cliente
  const fillContractData = (text: string) => {
    if (!text) return ''
    
    return text
      .replace(/\[NOME DA EMPRESA\]/g, formData.name || '[NOME DA EMPRESA]')
      .replace(/\[CNPJ\]/g, formData.cpfCnpj || '[CNPJ]')
      .replace(/\[ENDEREÇO COMPLETO\]/g, formData.street || '[ENDEREÇO COMPLETO]')
      .replace(/\[NÚMERO\]/g, formData.number || '[NÚMERO]')
      .replace(/\[BAIRRO\]/g, formData.neighborhood || '[BAIRRO]')
      .replace(/\[CEP\]/g, formData.cep || '[CEP]')
      .replace(/\[CIDADE\]/g, formData.city || '[CIDADE]')
      .replace(/\[UF\]/g, formData.state || '[UF]')
      .replace(/\[EMAIL\]/g, formData.email || '[EMAIL]')
      .replace(/\[TELEFONE\]/g, formData.phone || '[TELEFONE]')
  }

  // Função para converter markdown em HTML estilizado
  const markdownToHtml = (markdown: string) => {
    if (!markdown) return ''
    
    let html = fillContractData(markdown)
    
    // Títulos
    html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold text-blue-700 mb-2 mt-4">$1</h3>')
    html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-blue-800 mb-3 mt-5 border-b-2 border-blue-200 pb-2">$1</h2>')
    html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-blue-900 mb-4 mt-6 border-b-2 border-blue-300 pb-2">$1</h1>')
    
    // Blockquotes
    html = html.replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-3 bg-blue-50 italic text-gray-700">$1</blockquote>')
    
    // Negrito e itálico
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900">$1</strong>')
    html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
    
    // Links
    html = html.replace(/\[([^\]]+)\]\(([^\)]+)\)/g, '<a href="$2" class="text-blue-600 hover:underline" target="_blank">$1</a>')
    
    // Listas não ordenadas
    html = html.replace(/^\- (.*$)/gim, '<li class="ml-4 mb-1 flex items-start"><span class="mr-2">•</span><span>$1</span></li>')
    html = html.replace(/^• (.*$)/gim, '<li class="ml-4 mb-1 flex items-start"><span class="mr-2">•</span><span>$1</span></li>')
    
    // Listas numeradas
    html = html.replace(/^(\d+)\. (.*$)/gim, '<li class="ml-4 mb-1 flex items-start"><span class="mr-2 font-semibold text-blue-600">$1.</span><span>$2</span></li>')
    html = html.replace(/^([a-z])\) (.*$)/gim, '<li class="ml-6 mb-1 text-sm flex items-start"><span class="mr-2">$1)</span><span>$2</span></li>')
    
    // Checkboxes
    html = html.replace(/\[ \]/g, '<input type="checkbox" disabled class="mr-2" />')
    html = html.replace(/\[x\]/gi, '<input type="checkbox" checked disabled class="mr-2" />')
    
    // Tabelas - melhor formatação
    const lines = html.split('\n')
    let inTable = false
    let tableHtml = ''
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      
      if (line.startsWith('|') && line.endsWith('|')) {
        if (!inTable) {
          tableHtml = '<table class="min-w-full border-collapse border border-gray-300 my-4"><tbody>'
          inTable = true
        }
        
        const cells = line.split('|').filter(c => c.trim())
        const isHeaderSeparator = cells.every(c => /^[\s\-:]+$/.test(c))
        
        if (isHeaderSeparator) continue
        
        const isHeader = i === 0 || (i > 0 && !lines[i-1].includes('|'))
        const tag = isHeader ? 'th' : 'td'
        const className = isHeader ? 'border border-gray-300 px-3 py-2 bg-blue-50 font-bold text-gray-900 text-left' : 'border border-gray-300 px-3 py-2 text-gray-700'
        
        tableHtml += '<tr>'
        cells.forEach(cell => {
          tableHtml += `<${tag} class="${className}">${cell.trim()}</${tag}>`
        })
        tableHtml += '</tr>'
        
        lines[i] = ''
      } else if (inTable) {
        tableHtml += '</tbody></table>'
        lines[i] = tableHtml + '\n' + line
        tableHtml = ''
        inTable = false
      }
    }
    
    if (inTable) {
      tableHtml += '</tbody></table>'
      lines.push(tableHtml)
    }
    
    html = lines.join('\n')
    
    // Separadores
    html = html.replace(/^---+$/gim, '<hr class="my-6 border-t-2 border-gray-300"/>')
    
    // Parágrafos (wrap text in paragraphs)
    const paragraphs = html.split('\n\n')
    html = paragraphs.map(p => {
      const trimmed = p.trim()
      if (!trimmed) return ''
      if (trimmed.startsWith('<')) return trimmed
      return `<p class="mb-3 text-gray-700 leading-relaxed">${trimmed}</p>`
    }).join('\n')
    
    // Emojis e ícones coloridos
    html = html.replace(/✅/g, '<span class="text-green-500 text-lg">✅</span>')
    html = html.replace(/❌/g, '<span class="text-red-500 text-lg">❌</span>')
    html = html.replace(/📋/g, '<span class="text-blue-500 text-lg">📋</span>')
    html = html.replace(/💰/g, '<span class="text-yellow-500 text-lg">💰</span>')
    html = html.replace(/💳/g, '<span class="text-purple-500 text-lg">💳</span>')
    html = html.replace(/📌/g, '<span class="text-red-500 text-lg">📌</span>')
    html = html.replace(/🎯/g, '<span class="text-orange-500 text-lg">🎯</span>')
    html = html.replace(/🌐/g, '<span class="text-blue-500 text-lg">🌐</span>')
    html = html.replace(/📧/g, '<span class="text-blue-500 text-lg">📧</span>')
    html = html.replace(/💬/g, '<span class="text-green-500 text-lg">💬</span>')
    html = html.replace(/📱/g, '<span class="text-purple-500 text-lg">📱</span>')
    html = html.replace(/📞/g, '<span class="text-blue-500 text-lg">📞</span>')
    html = html.replace(/📖/g, '<span class="text-blue-600 text-lg">📖</span>')
    html = html.replace(/🔗/g, '<span class="text-blue-500 text-lg">🔗</span>')
    
    return '<div class="text-gray-700 space-y-2">' + html + '</div>'
  }

  // Form State
  const [formData, setFormData] = useState<CheckoutFormData>({
    name: '',
    email: '',
    cpfCnpj: '',
    phone: '',
    razaoSocial: '',
    nomeFantasia: '',
    username: '',
    senha: '',
    confirmarSenha: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    planId: plano.id,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const formatCPFCNPJ = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
    }
    return numbers.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5')
  }

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length === 10) {
      return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
    }
    return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
  }

  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    return numbers.replace(/(\d{5})(\d{3})/, '$1-$2')
  }

  // Validação de campos obrigatórios por step
  const isStep1Valid = () => {
    const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
    return formData.name.trim() !== '' && 
           formData.username.trim() !== '' && 
           /^[a-zA-Z0-9_]{3,20}$/.test(formData.username) &&
           formData.cpfCnpj.replace(/\D/g, '').length >= 11 &&
           formData.razaoSocial.trim() !== '' &&
           formData.email.trim() !== '' &&
           /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) &&
           formData.phone.replace(/\D/g, '').length >= 10 &&
           formData.senha.trim() !== '' &&
           senhaRegex.test(formData.senha) &&
           formData.confirmarSenha.trim() !== '' &&
           formData.senha === formData.confirmarSenha
  }

  const isStep2Valid = () => {
    return formData.cep.replace(/\D/g, '').length === 8 &&
           formData.street.trim() !== '' &&
           formData.number.trim() !== '' &&
           formData.neighborhood.trim() !== '' &&
           formData.city.trim() !== '' &&
           formData.state.trim() !== ''
  }

  const isStep3Valid = () => {
    return true // Step 3 só precisa aceitar os termos, validado em isCurrentStepValid
  }

  const isCurrentStepValid = () => {
    if (step === 1) return isStep1Valid()
    if (step === 2) return isStep2Valid()
    if (step === 3) return isStep3Valid() && termsAccepted
    return true
  }

  const buscarCEP = async (cep: string) => {
    const cepNumeros = cep.replace(/\D/g, '')
    if (cepNumeros.length === 8) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 3000) // 3 segundos timeout
        
        const response = await fetch(`https://viacep.com.br/ws/${cepNumeros}/json/`, {
          mode: 'cors',
          headers: {
            'Accept': 'application/json',
          },
          signal: controller.signal,
        })
        
        clearTimeout(timeoutId)
        
        if (!response.ok) {
          throw new Error('CEP não encontrado')
        }
        
        const data = await response.json()
        
        if (data.erro) {
          console.warn('CEP não encontrado na base do ViaCEP')
          return
        }
        
        setFormData((prev) => ({
          ...prev,
          street: data.logradouro || '',
          neighborhood: data.bairro || '',
          city: data.localidade || '',
          state: data.uf || '',
        }))
      } catch (error: any) {
        // Erro silencioso - não impacta o usuário
        // O CEP pode ser válido mesmo que a API esteja fora ou bloqueada
        if (error.name === 'AbortError') {
          console.warn('Timeout ao buscar CEP - API muito lenta')
        } else {
          console.warn('Não foi possível buscar CEP automaticamente:', error.message)
        }
        // Usuário pode preencher manualmente
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // Validar senha forte
      const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
      if (!senhaRegex.test(formData.senha)) {
        setError('A senha deve ter no mínimo 8 caracteres, incluindo letras maiúsculas, minúsculas e números')
        setLoading(false)
        return
      }

      // Validar se as senhas coincidem
      if (formData.senha !== formData.confirmarSenha) {
        setError('As senhas não coincidem')
        setLoading(false)
        return
      }

      // Obter IP real do cliente (com fallback se API falhar)
      let clientIP = 'unknown'
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 3000)
        
        const ipResponse = await fetch('https://api.ipify.org?format=json', {
          signal: controller.signal,
        })
        
        clearTimeout(timeoutId)
        
        if (ipResponse.ok) {
          const ipData = await ipResponse.json()
          clientIP = ipData.ip || 'unknown'
        }
      } catch (ipError) {
        console.warn('Não foi possível obter IP do cliente, usando fallback:', ipError)
      }

      // PASSO 1: Cadastrar cliente na tabela 'clientes'
      console.log('📝 Cadastrando cliente...')
      const clienteResponse = await fetch('/api/clientes/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cnpj: formData.cpfCnpj,
          razaoSocial: formData.razaoSocial,
          nomeFantasia: formData.nomeFantasia,
          email: formData.email,
          telefone: formData.phone,
          nomeResponsavel: formData.name,
          username: formData.username,
          senha: formData.senha,
          endereco: {
            logradouro: formData.street,
            numero: formData.number,
            complemento: formData.complement,
            bairro: formData.neighborhood,
            cep: formData.cep,
            nomeMunicipio: formData.city,
            uf: formData.state,
          },
          plano: {
            id: plano.id,
            nome: plano.nome,
            preco: plano.preco,
          },
        }),
      })

      const clienteText = await clienteResponse.text()
      let clienteResult: any = null
      
      if (clienteText && clienteText.trim().length > 0) {
        try {
          clienteResult = JSON.parse(clienteText)
        } catch (e) {
          console.error('Erro ao fazer parse do JSON do cliente:', e)
        }
      }

      if (!clienteResponse.ok) {
        const errorMsg = clienteResult?.error || 'Erro ao cadastrar cliente'
        throw new Error(errorMsg)
      }

      console.log('✅ Cliente cadastrado:', clienteResult?.clienteId)

      // PASSO 2: Registrar aceite do contrato
      console.log('📋 Registrando aceite do contrato...')
      const contractAcceptanceResponse = await fetch('/api/contract-acceptance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerData: {
            name: formData.name,
            email: formData.email,
            cpfCnpj: formData.cpfCnpj,
            phone: formData.phone,
            street: formData.street,
            number: formData.number,
            complement: formData.complement,
            neighborhood: formData.neighborhood,
            city: formData.city,
            state: formData.state,
            cep: formData.cep,
          },
          planData: {
            id: plano.id,
            name: plano.nome,
            price: plano.preco,
            period: plano.periodo,
            mercadopagoId: plano.mercadopagoId,
          },
          acceptanceDate: new Date().toISOString(),
          ipAddress: clientIP,
          userAgent: navigator.userAgent,
          contractVersion: '1.0',
        }),
      })

      // Verificar se há conteúdo antes de fazer parse
      let contractResult: any = null
      const contentType = contractAcceptanceResponse.headers.get('content-type')
      
      if (contentType && contentType.includes('application/json')) {
        const text = await contractAcceptanceResponse.text()
        if (text && text.trim().length > 0) {
          try {
            contractResult = JSON.parse(text)
          } catch (e) {
            console.error('Erro ao fazer parse do JSON:', e)
            throw new Error('Resposta inválida do servidor')
          }
        }
      }

      if (!contractAcceptanceResponse.ok) {
        console.error('Erro ao registrar aceite:', contractResult)
        throw new Error(contractResult?.error || 'Erro ao registrar aceite do contrato')
      }

      console.log('Aceite registrado:', contractResult?.acceptanceId || 'OK')

      // 2. DEPOIS: Preparar dados para o Mercado Pago
      const subscriptionData = {
        planId: plano.mercadopagoId, // Usando ID do Mercado Pago
        customer: {
          name: formData.name,
          email: formData.email,
          cpfCnpj: formData.cpfCnpj.replace(/\D/g, ''),
          phone: formData.phone.replace(/\D/g, ''),
          address: {
            zip_code: formData.cep.replace(/\D/g, ''),
            street_name: formData.street,
            street_number: formData.number,
            neighborhood: formData.neighborhood,
            city: formData.city,
            federal_unit: formData.state,
          }
        },
        metadata: {
          contractAcceptanceId: contractResult?.acceptanceId || 'unknown',
          acceptanceDate: new Date().toISOString(),
        }
      }

      // 3. Enviar para a API do Mercado Pago
      const response = await fetch('/api/mercadopago/create-subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(subscriptionData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.details?.message || result.error || 'Erro ao iniciar pagamento')
      }

      if (result.init_point) {
        // Redirecionar para o Mercado Pago
        window.location.href = result.init_point
      } else {
        throw new Error('Link de pagamento não retornado')
      }

    } catch (err: any) {
      console.error('Erro no checkout:', err)
      setError(err.message || 'Erro ao processar pagamento. Tente novamente.')
      setLoading(false)
    }
  }

  const nextStep = () => {
    if (step < 4) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8 animate-fade-in flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Finalizar Assinatura</h2>
            <p className="text-sm text-gray-600 mt-1">
              {plano.nome} - R$ {plano.preco}/{plano.periodo}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center p-6 border-b shrink-0">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  {s}
                </div>
                {s < 4 && <div className={`w-8 h-1 transition-colors ${step > s ? 'bg-blue-600' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
          <div className="absolute mt-10 text-xs text-gray-500 font-medium">
            {step === 1 && 'Dados Pessoais'}
            {step === 2 && 'Endereço'}
            {step === 3 && 'Contrato'}
            {step === 4 && 'Pagamento'}
          </div>
        </div>

        {/* Form - Scrollable Area */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar flex-1">

          {/* Step 1: Dados Pessoais e Empresariais */}
          {step === 1 && (
            <div className="space-y-4 animate-slide-in">
              <h3 className="text-lg font-semibold mb-4">Dados Cadastrais</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Responsável *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="João Silva"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome de Usuário *
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                  autoComplete="off"
                  placeholder="usuario123"
                  pattern="[a-zA-Z0-9_]{3,20}"
                  title="3-20 caracteres (letras, números e _)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Este será seu nome de usuário para login no sistema
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CNPJ da Empresa *
                </label>
                <input
                  type="text"
                  name="cpfCnpj"
                  value={formData.cpfCnpj}
                  onChange={(e) => {
                    const formatted = formatCPFCNPJ(e.target.value)
                    setFormData((prev) => ({ ...prev, cpfCnpj: formatted }))
                  }}
                  required
                  maxLength={18}
                  placeholder="00.000.000/0000-00"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Razão Social *
                </label>
                <input
                  type="text"
                  name="razaoSocial"
                  value={formData.razaoSocial}
                  onChange={handleInputChange}
                  required
                  placeholder="Minha Empresa Ltda"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome Fantasia
                </label>
                <input
                  type="text"
                  name="nomeFantasia"
                  value={formData.nomeFantasia}
                  onChange={handleInputChange}
                  placeholder="Nome comercial da empresa (opcional)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Empresarial (Login) *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="contato@empresa.com.br"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Telefone/WhatsApp *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => {
                    const formatted = formatPhone(e.target.value)
                    setFormData((prev) => ({ ...prev, phone: formatted }))
                  }}
                  required
                  maxLength={15}
                  placeholder="(11) 99999-9999 ou (11) 3333-4444"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Senha de Acesso *
                </label>
                <input
                  type="password"
                  name="senha"
                  value={formData.senha}
                  onChange={handleInputChange}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="Mínimo 8 caracteres"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                {formData.senha && (
                  <div className="mt-2 space-y-1">
                    <p className={`text-xs ${formData.senha.length >= 8 ? 'text-green-600' : 'text-red-600'}`}>
                      {formData.senha.length >= 8 ? '✓' : '✗'} Mínimo 8 caracteres
                    </p>
                    <p className={`text-xs ${/[A-Z]/.test(formData.senha) ? 'text-green-600' : 'text-red-600'}`}>
                      {/[A-Z]/.test(formData.senha) ? '✓' : '✗'} Pelo menos uma letra maiúscula
                    </p>
                    <p className={`text-xs ${/[a-z]/.test(formData.senha) ? 'text-green-600' : 'text-red-600'}`}>
                      {/[a-z]/.test(formData.senha) ? '✓' : '✗'} Pelo menos uma letra minúscula
                    </p>
                    <p className={`text-xs ${/[0-9]/.test(formData.senha) ? 'text-green-600' : 'text-red-600'}`}>
                      {/[0-9]/.test(formData.senha) ? '✓' : '✗'} Pelo menos um número
                    </p>
                    <p className={`text-xs ${/[!@#$%^&*(),.?":{}|<>]/.test(formData.senha) ? 'text-green-600' : 'text-gray-500'}`}>
                      {/[!@#$%^&*(),.?":{}|<>]/.test(formData.senha) ? '✓' : '○'} Caractere especial (recomendado)
                    </p>
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Esta será sua senha para acessar o sistema EmiteMax
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirmar Senha *
                </label>
                <input
                  type="password"
                  name="confirmarSenha"
                  value={formData.confirmarSenha}
                  onChange={handleInputChange}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="Digite a senha novamente"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 ${
                    formData.confirmarSenha && formData.senha !== formData.confirmarSenha
                      ? 'border-red-500'
                      : 'border-gray-300'
                  }`}
                />
                {formData.confirmarSenha && formData.senha !== formData.confirmarSenha && (
                  <p className="text-xs text-red-600 mt-1">
                    ✗ As senhas não coincidem
                  </p>
                )}
                {formData.confirmarSenha && formData.senha === formData.confirmarSenha && formData.senha.length >= 8 && (
                  <p className="text-xs text-green-600 mt-1">
                    ✓ Senhas coincidem
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Endereço */}
          {step === 2 && (
            <div className="space-y-4 animate-slide-in">
              <h3 className="text-lg font-semibold mb-4">Endereço de Cobrança</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CEP *
                </label>
                <input
                  type="text"
                  name="cep"
                  value={formData.cep}
                  onChange={(e) => {
                    const formatted = formatCEP(e.target.value)
                    setFormData((prev) => ({ ...prev, cep: formatted }))
                    buscarCEP(formatted)
                  }}
                  required
                  maxLength={9}
                  placeholder="00000-000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rua *
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Número *
                  </label>
                  <input
                    type="text"
                    name="number"
                    value={formData.number}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Complemento
                </label>
                <input
                  type="text"
                  name="complement"
                  value={formData.complement}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bairro *
                </label>
                <input
                  type="text"
                  name="neighborhood"
                  value={formData.neighborhood}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cidade *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estado *
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    maxLength={2}
                    placeholder="SP"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 uppercase"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contrato e Termos */}
          {step === 3 && (
            <div className="space-y-6 animate-slide-in">
              {/* Logo e Cabeçalho */}
              <div className="text-center mb-6 pb-4 border-b-2 border-blue-500">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <FileText className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">EmiteMax</h2>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Contrato de Licença e Termos de Uso</h3>
                <p className="text-gray-600 text-sm mt-2">Leia atentamente antes de prosseguir</p>
              </div>

              {/* Dados do Cliente */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500" />
                  Dados do Contratante
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><strong>Nome:</strong> {formData.name}</div>
                  <div><strong>CPF/CNPJ:</strong> {formData.cpfCnpj}</div>
                  <div><strong>Email:</strong> {formData.email}</div>
                  <div><strong>Telefone:</strong> {formData.phone}</div>
                  <div className="col-span-2"><strong>Endereço:</strong> {formData.street}, {formData.number} - {formData.neighborhood}</div>
                  <div><strong>Cidade:</strong> {formData.city}</div>
                  <div><strong>Estado:</strong> {formData.state}</div>
                  <div className="col-span-2"><strong>Plano Contratado:</strong> {plano.nome} - R$ {plano.preco}/{plano.periodo}</div>
                </div>
              </div>

              {/* Resumo Formatado */}
              <div className="bg-white p-5 rounded-lg border-2 border-blue-100 shadow-sm">
                <h4 className="font-bold text-blue-800 mb-3 text-lg flex items-center gap-2">
                  📋 Resumo do Contrato
                </h4>
                <div 
                  className="text-sm max-h-80 overflow-y-auto custom-scrollbar prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: markdownToHtml(summaryText) }}
                />
              </div>

              {/* Contrato Completo (Toggle) */}
              <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowFullContract(!showFullContract)}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <span className="font-semibold text-gray-800 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    Contrato Completo de Licenciamento
                  </span>
                  {showFullContract ? <ChevronUp className="w-5 h-5 text-gray-600" /> : <ChevronDown className="w-5 h-5 text-gray-600" />}
                </button>
                
                {showFullContract && (
                  <div className="p-5 border-t-2 bg-white">
                    <div 
                      className="bg-gray-50 p-5 rounded border h-96 overflow-y-auto custom-scrollbar prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: markdownToHtml(contractText) }}
                    />
                  </div>
                )}
              </div>

              {/* Checkbox de Aceite */}
              <div className="flex items-start gap-3 p-5 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200 shadow-sm">
                <div className="flex items-center h-5 mt-0.5">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                  />
                </div>
                <div className="text-sm">
                  <label htmlFor="terms" className="font-semibold text-gray-900 cursor-pointer select-none block mb-1">
                    ✅ Declaro que li e concordo com todos os termos
                  </label>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    Ao marcar esta caixa, você aceita o <strong>{plano.nome}</strong>, o Resumo do Contrato e o Contrato de Licença de Software completo apresentados acima. 
                    Esta ação tem validade legal e você será vinculado aos termos estabelecidos.
                  </p>
                  <p className="text-green-700 font-medium text-xs mt-2">
                    📅 Data de aceite: {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirmação e Pagamento */}
          {step === 4 && (
            <div className="space-y-6 text-center animate-slide-in">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Tudo pronto!</h3>
                <p className="text-gray-600">
                  Os dados foram preenchidos e o contrato aceito.
                  <br/>
                  Clique abaixo para ir ao ambiente seguro do Mercado Pago.
                </p>
                <div className="mt-4 text-sm text-gray-500 text-left bg-white p-4 rounded-lg border">
                  <p><strong>Plano:</strong> {plano.nome}</p>
                  <p><strong>Valor:</strong> R$ {plano.preco} / {plano.periodo}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p className="mt-2 text-xs text-green-600 flex items-center gap-1">
                    <Check className="w-3 h-3" /> Contrato aceito em {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Informações sobre Forma de Pagamento */}
              <div className="bg-blue-50 p-5 rounded-xl border border-blue-200">
                <h4 className="font-bold text-blue-900 mb-3 flex items-center justify-center gap-2">
                  💳 Forma de Pagamento
                </h4>
                <div className="bg-white p-4 rounded-lg border border-blue-100">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-2xl">💳</span>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-gray-900">Cartão de Crédito</p>
                      <p className="text-xs text-gray-600">Cobrança Recorrente Automática</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200 text-left space-y-1 text-xs text-gray-600">
                    <p className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Cobrança automática no início de cada período</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Você cadastra o cartão uma vez no Mercado Pago</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Ambiente 100% seguro (PCI DSS Compliant)</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Cancele a qualquer momento sem multa</span>
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500 italic">
                      💡 <strong>Nota:</strong> Planos de assinatura aceitam apenas cartão de crédito para renovação automática. Planos avulsos podem aceitar PIX.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t shrink-0">
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                disabled={loading}
                className="px-6 py-2 text-gray-600 hover:text-gray-900 font-medium disabled:opacity-50"
              >
                Voltar
              </button>
            )}
            
            {step < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={!isCurrentStepValid()}
                className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {step === 3 ? 'Aceitar e Continuar' : 'Continuar'}
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="ml-auto flex items-center gap-2 px-8 py-3 bg-[#009EE3] text-white rounded-lg font-bold hover:bg-[#008CC9] transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processando...' : (
                  <>
                    Ir para Pagamento
                    <ExternalLink className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Loader2 } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { trackEvent } from '@/lib/analytics'
import Link from 'next/link'

const cadastroSchema = z.object({
  cnpj: z.string().min(14, 'CNPJ inválido').max(18),
  razao_social: z.string().min(3, 'Razão social obrigatória'),
  nome_fantasia: z.string().optional(),
  email: z.string().email('Email inválido'),
  telefone: z.string().min(10, 'Telefone inválido'),
  nome_responsavel: z.string().min(3, 'Nome do responsável obrigatório'),
  senha: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres'),
  confirmar_senha: z.string(),
  aceito_termos: z.boolean().refine(val => val === true, {
    message: 'Você deve aceitar os termos de uso',
  }),
}).refine(data => data.senha === data.confirmar_senha, {
  message: 'As senhas não coincidem',
  path: ['confirmar_senha'],
})

type CadastroForm = z.infer<typeof cadastroSchema>

export default function Cadastro() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CadastroForm>({
    resolver: zodResolver(cadastroSchema),
  })

  const onSubmit = async (data: CadastroForm) => {
    setLoading(true)
    setError('')
    trackEvent('sign_up_start', { form: 'cadastro' })

    try {
      // TODO: Integrar com a API real
      console.log('Dados do cadastro:', data)
      
      // Simulação de chamada à API
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setSuccess(true)
      trackEvent('sign_up_complete', { form: 'cadastro' })
    } catch (err) {
      setError('Erro ao criar conta. Tente novamente.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const formatCNPJ = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .slice(0, 18)
  }

  const formatTelefone = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/^(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 15)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-4">Conta criada com sucesso!</h2>
            <p className="text-gray-600 mb-6">
              Enviamos um email de confirmação para você. Verifique sua caixa de entrada.
            </p>
            <Link
              href="https://api.emitemax.com.br/auth/login"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Fazer Login
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Comece seu teste agora mesmo
            </h1>
            <p className="text-xl text-gray-600">
              7 dias • Cancele quando quiser
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CNPJ *
                </label>
                <input
                  {...register('cnpj')}
                  type="text"
                  placeholder="00.000.000/0000-00"
                  onChange={(e) => {
                    e.target.value = formatCNPJ(e.target.value)
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.cnpj && (
                  <p className="text-red-600 text-sm mt-1">{errors.cnpj.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Razão Social *
                </label>
                <input
                  {...register('razao_social')}
                  type="text"
                  placeholder="Empresa Ltda"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.razao_social && (
                  <p className="text-red-600 text-sm mt-1">{errors.razao_social.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Fantasia
                </label>
                <input
                  {...register('nome_fantasia')}
                  type="text"
                  placeholder="Minha Empresa"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email empresarial (Login) *
                </label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="contato@empresa.com.br"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone/WhatsApp *
                </label>
                <input
                  {...register('telefone')}
                  type="text"
                  placeholder="(00) 00000-0000"
                  onChange={(e) => {
                    e.target.value = formatTelefone(e.target.value)
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.telefone && (
                  <p className="text-red-600 text-sm mt-1">{errors.telefone.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Responsável *
                </label>
                <input
                  {...register('nome_responsavel')}
                  type="text"
                  placeholder="João Silva"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.nome_responsavel && (
                  <p className="text-red-600 text-sm mt-1">{errors.nome_responsavel.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha *
                </label>
                <input
                  {...register('senha')}
                  type="password"
                  placeholder="Mínimo 8 caracteres"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.senha && (
                  <p className="text-red-600 text-sm mt-1">{errors.senha.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmar Senha *
                </label>
                <input
                  {...register('confirmar_senha')}
                  type="password"
                  placeholder="Digite a senha novamente"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {errors.confirmar_senha && (
                  <p className="text-red-600 text-sm mt-1">{errors.confirmar_senha.message}</p>
                )}
              </div>

              <div className="flex items-start">
                <input
                  {...register('aceito_termos')}
                  type="checkbox"
                  className="mt-1 mr-2"
                />
                <label className="text-sm text-gray-600">
                  Aceito os{' '}
                  <Link href="/termos" className="text-blue-600 hover:underline">
                    termos de uso
                  </Link>{' '}
                  e a{' '}
                  <Link href="/privacidade" className="text-blue-600 hover:underline">
                    política de privacidade
                  </Link>
                </label>
              </div>
              {errors.aceito_termos && (
                <p className="text-red-600 text-sm">{errors.aceito_termos.message}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={20} />
                    Criando conta...
                  </>
                ) : (
                  'Criar Conta Grátis'
                )}
              </button>

              <p className="text-center text-gray-600">
                Já tem uma conta?{' '}
                <Link href="https://api.emitemax.com.br/auth/login" className="text-blue-600 hover:underline">
                  Fazer login
                </Link>
              </p>
            </form>
          </div>

          <div className="text-center mt-6 text-gray-600">
            🔒 Seus dados estão seguros e protegidos
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

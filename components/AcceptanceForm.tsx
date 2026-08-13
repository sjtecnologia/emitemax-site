'use client'

import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Loader2, CheckCircle2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { trackEvent } from '@/lib/analytics'

type Props = {
  token: string
  customerName: string
  customerEmail: string
  customerCpfCnpj: string | null
  customerPhone: string | null
  companyName: string | null
  planName: string
  planPrice: number
  planPeriod: string
}

const onlyDigits = (value: string) => value.replace(/\D/g, '')

const formatCnpj = (value: string) =>
  onlyDigits(value)
    .slice(0, 14)
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2')

const formatCep = (value: string) =>
  onlyDigits(value).slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2')

export default function AcceptanceForm(props: Props) {
  const [contract, setContract] = useState('')
  const [loadingContract, setLoadingContract] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [accepted, setAccepted] = useState(false)

  const [form, setForm] = useState({
    cnpj: props.customerCpfCnpj ? formatCnpj(props.customerCpfCnpj) : '',
    razaoSocial: props.companyName ?? '',
    nomeFantasia: '',
    email: props.customerEmail,
    telefone: props.customerPhone ?? '',
    nomeResponsavel: props.customerName,
    username: '',
    senha: '',
    confirmarSenha: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
  })

  useEffect(() => {
    fetch('/contrato.md')
      .then((response) => response.text())
      .then(setContract)
      .catch(() => setContract('Não foi possível carregar o contrato.'))
      .finally(() => setLoadingContract(false))
  }, [])

  const update = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const buscarCep = async (cep: string) => {
    const digits = onlyDigits(cep)
    if (digits.length !== 8) return

    try {
      const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`)
      const data = await response.json()
      if (data.erro) return

      setForm((prev) => ({
        ...prev,
        logradouro: data.logradouro || prev.logradouro,
        bairro: data.bairro || prev.bairro,
        cidade: data.localidade || prev.cidade,
        estado: data.uf || prev.estado,
      }))
    } catch {
      // Endereco pode ser preenchido manualmente se o servico estiver indisponivel.
    }
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')

    if (form.senha !== form.confirmarSenha) {
      setError('As senhas não conferem.')
      return
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(form.senha)) {
      setError('A senha precisa ter no mínimo 8 caracteres, com letra maiúscula, minúscula e número.')
      return
    }

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(form.username)) {
      setError('O nome de usuário deve ter de 3 a 20 caracteres, usando letras, números ou _.')
      return
    }

    if (!accepted) {
      setError('É necessário aceitar os termos do contrato.')
      return
    }

    setSubmitting(true)

    try {
      const response = await fetch(`/api/aceite/${props.token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cnpj: form.cnpj,
          razaoSocial: form.razaoSocial,
          nomeFantasia: form.nomeFantasia,
          email: form.email,
          telefone: form.telefone,
          nomeResponsavel: form.nomeResponsavel,
          username: form.username,
          senha: form.senha,
          endereco: {
            cep: form.cep,
            logradouro: form.logradouro,
            numero: form.numero,
            complemento: form.complemento,
            bairro: form.bairro,
            cidade: form.cidade,
            estado: form.estado,
          },
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error || 'Não foi possível registrar o aceite.')
        return
      }

      trackEvent('sign_up_complete', { form: 'aceite_contrato' })
      setDone(true)
    } catch {
      setError('Erro de conexão. Verifique sua internet e tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <section className="container mx-auto max-w-2xl px-6 py-24 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success-600" aria-hidden="true" />
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink-900">
          Contrato aceito com sucesso
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-600">
          Sua conta foi criada e o aceite ficou registrado. Em instantes você poderá acessar o
          EmiteMax com o usuário que acabou de cadastrar.
        </p>
        <Button href="https://api.emitemax.com.br/auth/login" external size="lg" className="mt-8">
          Acessar o sistema
        </Button>
      </section>
    )
  }

  const valor = props.planPrice.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  const field =
    'w-full rounded-md border border-ink-300 px-3 py-2.5 text-ink-900 outline-none focus:border-brand-600'
  const label = 'block text-sm font-medium text-ink-700 mb-1.5'

  return (
    <section className="container mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-ink-900 md:text-4xl">
        Aceite do contrato
      </h1>
      <p className="mt-4 leading-relaxed text-ink-600">
        Olá, {props.customerName}. Confira as condições combinadas, leia o contrato e conclua seu
        cadastro.
      </p>

      <dl className="mt-8 grid gap-4 rounded-lg border border-ink-200 bg-ink-50 p-6 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-ink-500">Plano</dt>
          <dd className="font-semibold text-ink-900">{props.planName}</dd>
        </div>
        <div>
          <dt className="text-sm text-ink-500">Valor</dt>
          <dd className="font-semibold text-ink-900">
            {valor} por {props.planPeriod}
          </dd>
        </div>
      </dl>

      <h2 className="mt-12 text-xl font-semibold text-ink-900">Contrato</h2>
      <div className="custom-scrollbar mt-4 max-h-96 overflow-y-auto rounded-lg border border-ink-200 p-6">
        {loadingContract ? (
          <p className="text-ink-500">Carregando contrato...</p>
        ) : (
          <div className="prose max-w-none">
            <ReactMarkdown>{contract}</ReactMarkdown>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-12">
        <h2 className="text-xl font-semibold text-ink-900">Dados da empresa</h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="cnpj">CNPJ *</label>
            <input
              id="cnpj"
              required
              className={field}
              value={form.cnpj}
              onChange={(e) => update('cnpj', formatCnpj(e.target.value))}
            />
          </div>
          <div>
            <label className={label} htmlFor="razaoSocial">Razão social *</label>
            <input
              id="razaoSocial"
              required
              className={field}
              value={form.razaoSocial}
              onChange={(e) => update('razaoSocial', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="nomeFantasia">Nome fantasia</label>
            <input
              id="nomeFantasia"
              className={field}
              value={form.nomeFantasia}
              onChange={(e) => update('nomeFantasia', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="nomeResponsavel">Responsável *</label>
            <input
              id="nomeResponsavel"
              required
              className={field}
              value={form.nomeResponsavel}
              onChange={(e) => update('nomeResponsavel', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="email">E-mail *</label>
            <input
              id="email"
              type="email"
              required
              className={field}
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="telefone">Telefone *</label>
            <input
              id="telefone"
              required
              className={field}
              value={form.telefone}
              onChange={(e) => update('telefone', e.target.value)}
            />
          </div>
        </div>

        <h2 className="mt-10 text-xl font-semibold text-ink-900">Endereço</h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="cep">CEP *</label>
            <input
              id="cep"
              required
              className={field}
              value={form.cep}
              onChange={(e) => update('cep', formatCep(e.target.value))}
              onBlur={(e) => buscarCep(e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="logradouro">Endereço *</label>
            <input
              id="logradouro"
              required
              className={field}
              value={form.logradouro}
              onChange={(e) => update('logradouro', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="numero">Número *</label>
            <input
              id="numero"
              required
              className={field}
              value={form.numero}
              onChange={(e) => update('numero', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="complemento">Complemento</label>
            <input
              id="complemento"
              className={field}
              value={form.complemento}
              onChange={(e) => update('complemento', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="bairro">Bairro *</label>
            <input
              id="bairro"
              required
              className={field}
              value={form.bairro}
              onChange={(e) => update('bairro', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="cidade">Cidade *</label>
            <input
              id="cidade"
              required
              className={field}
              value={form.cidade}
              onChange={(e) => update('cidade', e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="estado">Estado (UF) *</label>
            <input
              id="estado"
              required
              maxLength={2}
              className={field}
              value={form.estado}
              onChange={(e) => update('estado', e.target.value.toUpperCase())}
            />
          </div>
        </div>

        <h2 className="mt-10 text-xl font-semibold text-ink-900">Acesso ao sistema</h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={label} htmlFor="username">Nome de usuário *</label>
            <input
              id="username"
              required
              className={field}
              value={form.username}
              onChange={(e) => update('username', e.target.value)}
              aria-describedby="username-ajuda"
            />
            <p id="username-ajuda" className="mt-1.5 text-sm text-ink-500">
              De 3 a 20 caracteres, usando letras, números ou underline.
            </p>
          </div>
          <div>
            <label className={label} htmlFor="senha">Senha *</label>
            <input
              id="senha"
              type="password"
              required
              className={field}
              value={form.senha}
              onChange={(e) => update('senha', e.target.value)}
              aria-describedby="senha-ajuda"
            />
            <p id="senha-ajuda" className="mt-1.5 text-sm text-ink-500">
              Mínimo de 8 caracteres, com maiúscula, minúscula e número.
            </p>
          </div>
          <div>
            <label className={label} htmlFor="confirmarSenha">Confirmar senha *</label>
            <input
              id="confirmarSenha"
              type="password"
              required
              className={field}
              value={form.confirmarSenha}
              onChange={(e) => update('confirmarSenha', e.target.value)}
            />
          </div>
        </div>

        <label className="mt-10 flex gap-3 rounded-lg border border-ink-200 bg-ink-50 p-5">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <span className="text-sm leading-relaxed text-ink-700">
            Li e aceito os termos do contrato de licença e uso do EmiteMax, bem como as condições
            do plano {props.planName} no valor de {valor} por {props.planPeriod}.
          </span>
        </label>

        {error && (
          <p role="alert" className="mt-6 rounded-md border border-danger-500 bg-red-50 p-4 text-danger-600">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Registrando aceite...
            </>
          ) : (
            'Aceitar contrato e criar conta'
          )}
        </Button>
      </form>
    </section>
  )
}

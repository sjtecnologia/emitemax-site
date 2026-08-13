'use client'

import { useState } from 'react'
import { Copy, Check, Loader2 } from 'lucide-react'
import Button from '@/components/ui/Button'

const planos = [
  { id: 'plano-basico', nome: 'Pacote Básico', preco: 60, mercadopagoId: '115c4045b64e4ab2babd3484200829a2' },
  { id: 'plano-intermediario', nome: 'Pacote Intermediário', preco: 70, mercadopagoId: 'efe91d3117d5469eae8785352b20bb8f' },
  { id: 'plano-profissional', nome: 'Pacote Profissional', preco: 80, mercadopagoId: '8abddc26257b4eb7b9ea3c899d9fe71c' },
  { id: 'plano-empresarial', nome: 'Pacote Empresarial', preco: 140, mercadopagoId: '9b48fceb1f7c40b1b41f664d0544bb27' },
  { id: 'plano-ilimitado', nome: 'Pacote Ilimitado', preco: 300, mercadopagoId: '92a3a3184d8b4469abcef3f82aa392e5' },
]

type Result = { link: string; emailSent: boolean; expiresAt: string }

export default function AdminContratos() {
  const [adminToken, setAdminToken] = useState('')
  const [planoId, setPlanoId] = useState(planos[0].id)
  const [precoCustomizado, setPrecoCustomizado] = useState('')
  const [sendEmail, setSendEmail] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [copied, setCopied] = useState(false)

  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    companyName: '',
    customerCpfCnpj: '',
    customerPhone: '',
    notes: '',
  })

  const plano = planos.find((p) => p.id === planoId) ?? planos[0]
  const precoFinal = precoCustomizado ? Number(precoCustomizado) : plano.preco

  const update = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    setResult(null)
    setLoading(true)

    try {
      const response = await fetch('/api/admin/contract-links', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken,
        },
        body: JSON.stringify({
          ...form,
          planId: plano.id,
          planName: plano.nome,
          planPrice: precoFinal,
          planPeriod: 'mês',
          planMercadopagoId: plano.mercadopagoId,
          isCustomPrice: Boolean(precoCustomizado),
          sendEmail,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Não foi possível gerar o link.')
        return
      }

      setResult(data)
    } catch {
      setError('Erro de conexão ao gerar o link.')
    } finally {
      setLoading(false)
    }
  }

  const copiar = async () => {
    if (!result) return
    await navigator.clipboard.writeText(result.link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const field =
    'w-full rounded-md border border-ink-300 px-3 py-2.5 text-ink-900 outline-none focus:border-brand-600'
  const label = 'block text-sm font-medium text-ink-700 mb-1.5'

  return (
    <main className="min-h-screen bg-ink-50 py-16">
      <div className="container mx-auto max-w-2xl px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Gerar link de aceite de contrato
        </h1>
        <p className="mt-3 leading-relaxed text-ink-600">
          Use para clientes negociados fora do site. O cliente recebe um link, lê o contrato,
          aceita e a conta é criada automaticamente.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 rounded-lg border border-ink-200 bg-white p-6">
          <div>
            <label className={label} htmlFor="adminToken">Senha de administrador *</label>
            <input
              id="adminToken"
              type="password"
              required
              className={field}
              value={adminToken}
              onChange={(e) => setAdminToken(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="customerName">Nome do contato *</label>
              <input
                id="customerName"
                required
                className={field}
                value={form.customerName}
                onChange={(e) => update('customerName', e.target.value)}
              />
            </div>
            <div>
              <label className={label} htmlFor="customerEmail">E-mail *</label>
              <input
                id="customerEmail"
                type="email"
                required
                className={field}
                value={form.customerEmail}
                onChange={(e) => update('customerEmail', e.target.value)}
              />
            </div>
            <div>
              <label className={label} htmlFor="companyName">Empresa</label>
              <input
                id="companyName"
                className={field}
                value={form.companyName}
                onChange={(e) => update('companyName', e.target.value)}
              />
            </div>
            <div>
              <label className={label} htmlFor="customerCpfCnpj">CNPJ</label>
              <input
                id="customerCpfCnpj"
                className={field}
                value={form.customerCpfCnpj}
                onChange={(e) => update('customerCpfCnpj', e.target.value)}
              />
            </div>
            <div>
              <label className={label} htmlFor="customerPhone">Telefone</label>
              <input
                id="customerPhone"
                className={field}
                value={form.customerPhone}
                onChange={(e) => update('customerPhone', e.target.value)}
              />
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="plano">Plano *</label>
              <select
                id="plano"
                className={field}
                value={planoId}
                onChange={(e) => setPlanoId(e.target.value)}
              >
                {planos.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nome} — R$ {p.preco}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="precoCustomizado">Valor negociado</label>
              <input
                id="precoCustomizado"
                type="number"
                min="0"
                step="0.01"
                placeholder={`Padrão: ${plano.preco}`}
                className={field}
                value={precoCustomizado}
                onChange={(e) => setPrecoCustomizado(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-5">
            <label className={label} htmlFor="notes">Observações internas</label>
            <textarea
              id="notes"
              rows={2}
              className={field}
              value={form.notes}
              onChange={(e) => update('notes', e.target.value)}
            />
          </div>

          <label className="mt-6 flex items-center gap-3 text-ink-700">
            <input
              type="checkbox"
              checked={sendEmail}
              onChange={(e) => setSendEmail(e.target.checked)}
              className="h-4 w-4"
            />
            Enviar o link por e-mail para o cliente
          </label>

          {error && (
            <p role="alert" className="mt-6 rounded-md border border-danger-500 bg-red-50 p-4 text-danger-600">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="mt-8 w-full sm:w-auto">
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                Gerando...
              </>
            ) : (
              'Gerar link'
            )}
          </Button>
        </form>

        {result && (
          <div className="mt-8 rounded-lg border border-success-500 bg-white p-6">
            <h2 className="font-semibold text-ink-900">Link gerado</h2>
            <p className="mt-2 text-sm text-ink-600">
              Válido até {new Date(result.expiresAt).toLocaleDateString('pt-BR')}.{' '}
              {result.emailSent
                ? 'E-mail enviado ao cliente.'
                : 'E-mail não enviado — copie e envie manualmente.'}
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                readOnly
                value={result.link}
                className="flex-1 rounded-md border border-ink-300 bg-ink-50 px-3 py-2.5 text-sm text-ink-700"
                onFocus={(e) => e.target.select()}
                aria-label="Link de aceite gerado"
              />
              <Button type="button" variant="secondary" onClick={copiar}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" /> Copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" /> Copiar
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

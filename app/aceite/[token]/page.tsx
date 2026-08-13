import pool from '@/lib/db'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AcceptanceForm from '@/components/AcceptanceForm'
import { contact } from '@/lib/site-content'

export const dynamic = 'force-dynamic'

type Invitation = {
  token: string
  customer_name: string
  customer_email: string
  customer_cpf_cnpj: string | null
  customer_phone: string | null
  company_name: string | null
  plan_name: string
  plan_price: string
  plan_period: string
  status: string
  expires_at: string
}

async function getInvitation(token: string): Promise<Invitation | null> {
  const client = await pool.connect()
  try {
    const result = await client.query(
      `SELECT token, customer_name, customer_email, customer_cpf_cnpj, customer_phone,
              company_name, plan_name, plan_price, plan_period, status, expires_at
       FROM contract_invitations WHERE token = $1`,
      [token]
    )
    return result.rows[0] ?? null
  } catch (error) {
    console.error('Erro ao carregar convite:', error)
    return null
  } finally {
    client.release()
  }
}

function Aviso({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="conteudo" role="main">
        <section className="container mx-auto max-w-2xl px-6 py-24 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-ink-900">{titulo}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">{texto}</p>
          <p className="mt-8 text-sm text-ink-500">
            Precisa de ajuda? Fale com a gente pelo WhatsApp {contact.whatsappDisplay} ou pelo
            e-mail {contact.email}.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default async function AceitePage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params
  const invitation = await getInvitation(token)

  if (!invitation) {
    return (
      <Aviso
        titulo="Link não encontrado"
        texto="Este link de contrato não existe ou foi removido. Confira se você copiou o endereço completo."
      />
    )
  }

  if (invitation.status === 'aceito') {
    return (
      <Aviso
        titulo="Contrato já aceito"
        texto="Este contrato já foi aceito e a conta foi criada. Não é necessário fazer nada."
      />
    )
  }

  if (invitation.status === 'cancelado') {
    return (
      <Aviso
        titulo="Convite cancelado"
        texto="Este convite foi cancelado. Entre em contato com o nosso time para receber um novo link."
      />
    )
  }

  if (new Date(invitation.expires_at) < new Date()) {
    return (
      <Aviso
        titulo="Link expirado"
        texto="O prazo para aceitar este contrato terminou. Fale com o nosso time para receber um novo link."
      />
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="conteudo" role="main">
        <AcceptanceForm
          token={invitation.token}
          customerName={invitation.customer_name}
          customerEmail={invitation.customer_email}
          customerCpfCnpj={invitation.customer_cpf_cnpj}
          customerPhone={invitation.customer_phone}
          companyName={invitation.company_name}
          planName={invitation.plan_name}
          planPrice={Number(invitation.plan_price)}
          planPeriod={invitation.plan_period}
        />
      </main>
      <Footer />
    </div>
  )
}

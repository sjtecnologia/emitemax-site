import { NextRequest, NextResponse } from 'next/server'
import { randomBytes } from 'crypto'
import pool from '@/lib/db'
import { isAuthorizedAdmin } from '@/lib/admin-auth'
import { createTransporter, escapeHtml, mailFrom } from '@/lib/mailer'
import { site } from '@/lib/site-content'

const VALIDADE_DIAS = 7

/** O host publico nao pode vir do request: atras do proxy ele resolve para o host interno. */
function baseUrl(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.NODE_ENV === 'production') return site.url
  return request.nextUrl.origin
}

export async function POST(request: NextRequest) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  const client = await pool.connect()

  try {
    const body = await request.json()
    const {
      customerName,
      customerEmail,
      customerCpfCnpj,
      customerPhone,
      companyName,
      planId,
      planName,
      planPrice,
      planPeriod,
      planMercadopagoId,
      isCustomPrice,
      notes,
      sendEmail = true,
    } = body

    if (!customerName || !customerEmail || !planName || planPrice === undefined) {
      return NextResponse.json(
        { error: 'Informe nome, e-mail, plano e valor' },
        { status: 400 }
      )
    }

    const price = Number(planPrice)
    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json({ error: 'Valor do plano inválido' }, { status: 400 })
    }

    const token = randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + VALIDADE_DIAS * 24 * 60 * 60 * 1000)

    const result = await client.query(
      `INSERT INTO contract_invitations (
        token, customer_name, customer_email, customer_cpf_cnpj, customer_phone,
        company_name, plan_id, plan_name, plan_price, plan_period,
        plan_mercadopago_id, is_custom_price, notes, status, expires_at, created_by
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,'pendente',$14,'admin')
      RETURNING id, token, expires_at`,
      [
        token,
        customerName,
        customerEmail,
        customerCpfCnpj?.replace(/\D/g, '') || null,
        customerPhone?.replace(/\D/g, '') || null,
        companyName || null,
        planId || 'personalizado',
        planName,
        price,
        planPeriod || 'mês',
        planMercadopagoId || null,
        Boolean(isCustomPrice),
        notes || null,
        expiresAt,
      ]
    )

    const origin = baseUrl(request)
    const link = `${origin}/aceite/${token}`

    let emailSent = false
    if (sendEmail) {
      try {
        await createTransporter().sendMail({
          from: mailFrom(),
          to: customerEmail,
          subject: 'Seu contrato do EmiteMax está pronto para assinatura',
          html: buildEmail({
            name: customerName,
            planName,
            price,
            period: planPeriod || 'mês',
            link,
            expiresAt,
          }),
        })
        await client.query(
          `UPDATE contract_invitations SET email_sent_at = NOW(), updated_at = NOW() WHERE token = $1`,
          [token]
        )
        emailSent = true
      } catch (mailError) {
        // O link continua valido mesmo se o e-mail falhar; o vendedor pode enviar manualmente.
        console.error('Falha ao enviar e-mail do convite:', mailError)
      }
    }

    return NextResponse.json({
      success: true,
      link,
      token,
      emailSent,
      expiresAt: result.rows[0].expires_at,
    })
  } catch (error) {
    console.error('Erro ao criar convite de contrato:', error)
    return NextResponse.json({ error: 'Erro ao criar convite' }, { status: 500 })
  } finally {
    client.release()
  }
}

export async function GET(request: NextRequest) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }

  const client = await pool.connect()

  try {
    const result = await client.query(
      `SELECT token, customer_name, customer_email, plan_name, plan_price,
              status, expires_at, accepted_at, email_sent_at, created_at
       FROM contract_invitations
       ORDER BY created_at DESC
       LIMIT 50`
    )

    return NextResponse.json({ invitations: result.rows })
  } catch (error) {
    console.error('Erro ao listar convites:', error)
    return NextResponse.json({ error: 'Erro ao listar convites' }, { status: 500 })
  } finally {
    client.release()
  }
}

function buildEmail(data: {
  name: string
  planName: string
  price: number
  period: string
  link: string
  expiresAt: Date
}) {
  const valor = data.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  const validade = data.expiresAt.toLocaleDateString('pt-BR')

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
      <h2 style="color: #2563eb;">Seu contrato do EmiteMax</h2>
      <p>Olá, ${escapeHtml(data.name)}.</p>
      <p>Conforme combinamos, preparamos seu contrato para leitura e aceite digital.</p>

      <div style="background-color: #f1f5f9; padding: 16px; border-radius: 8px; margin: 20px 0;">
        <p style="margin: 0 0 8px;"><strong>Plano:</strong> ${escapeHtml(data.planName)}</p>
        <p style="margin: 0;"><strong>Valor:</strong> ${valor} por ${escapeHtml(data.period)}</p>
      </div>

      <p style="margin: 28px 0;">
        <a href="${data.link}"
           style="background-color: #2563eb; color: #ffffff; padding: 14px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">
          Ler e aceitar o contrato
        </a>
      </p>

      <p style="font-size: 14px; color: #475569;">
        Este link é pessoal e válido até <strong>${validade}</strong>.
      </p>

      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 28px 0;">
      <p style="color: #64748b; font-size: 12px;">
        Se você não reconhece esta mensagem, ignore este e-mail ou fale conosco em contato@emitemax.com.br
      </p>
    </div>
  `
}

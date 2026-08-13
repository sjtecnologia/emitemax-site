import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

/** Processa o aceite de um convite: cria a conta do cliente e registra o aceite. */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params
  const client = await pool.connect()

  try {
    const invitation = await client.query(
      `SELECT * FROM contract_invitations WHERE token = $1`,
      [token]
    )

    if (invitation.rows.length === 0) {
      return NextResponse.json({ error: 'Convite não encontrado' }, { status: 404 })
    }

    const invite = invitation.rows[0]

    if (invite.status === 'aceito') {
      return NextResponse.json({ error: 'Este contrato já foi aceito' }, { status: 409 })
    }

    if (invite.status === 'cancelado') {
      return NextResponse.json({ error: 'Este convite foi cancelado' }, { status: 410 })
    }

    if (new Date(invite.expires_at) < new Date()) {
      await client.query(
        `UPDATE contract_invitations SET status = 'expirado', updated_at = NOW() WHERE token = $1`,
        [token]
      )
      return NextResponse.json({ error: 'Este link expirou' }, { status: 410 })
    }

    const body = await request.json()
    const { cnpj, razaoSocial, nomeFantasia, email, telefone, nomeResponsavel, username, senha, endereco } = body

    if (!cnpj || !razaoSocial || !email || !nomeResponsavel || !username || !senha) {
      return NextResponse.json({ error: 'Preencha todos os campos obrigatórios' }, { status: 400 })
    }

    const ipAddress =
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      request.headers.get('x-real-ip') ||
      'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Reaproveita a rota de cadastro usada pelo checkout, sem duplicar a regra de negocio.
    const internalBase = process.env.INTERNAL_API_URL || request.nextUrl.origin
    const createResponse = await fetch(`${internalBase}/api/clientes/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cnpj,
        razaoSocial,
        nomeFantasia,
        email,
        telefone,
        nomeResponsavel,
        username,
        senha,
        endereco,
        plano: { nome: invite.plan_name },
      }),
    })

    const createResult = await createResponse.json()

    if (!createResponse.ok) {
      return NextResponse.json(
        { error: createResult.error || 'Não foi possível criar a conta' },
        { status: createResponse.status }
      )
    }

    const acceptanceId = `CONTRACT_${Date.now()}`

    await client.query(
      `INSERT INTO contract_acceptances (
        acceptance_id, customer_name, customer_email, customer_cpf_cnpj,
        customer_phone, customer_street, customer_number, customer_complement,
        customer_neighborhood, customer_city, customer_state, customer_cep,
        plan_id, plan_name, plan_price, plan_period, plan_mercadopago_id,
        acceptance_date, ip_address, user_agent, contract_version, source, invitation_token
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,NOW(),$18,$19,$20,'negociacao-direta',$21
      )`,
      [
        acceptanceId,
        nomeResponsavel,
        email,
        cnpj.replace(/\D/g, ''),
        telefone?.replace(/\D/g, '') || '',
        endereco?.logradouro || null,
        endereco?.numero || null,
        endereco?.complemento || null,
        endereco?.bairro || null,
        endereco?.cidade || null,
        endereco?.estado || null,
        endereco?.cep?.replace(/\D/g, '') || null,
        invite.plan_id,
        invite.plan_name,
        invite.plan_price,
        invite.plan_period,
        invite.plan_mercadopago_id,
        ipAddress,
        userAgent,
        '2.0',
        token,
      ]
    )

    await client.query(
      `UPDATE contract_invitations
       SET status = 'aceito', accepted_at = NOW(), acceptance_id = $2, cliente_id = $3, updated_at = NOW()
       WHERE token = $1`,
      [token, acceptanceId, createResult.clienteId || null]
    )

    return NextResponse.json({
      success: true,
      acceptanceId,
      clienteId: createResult.clienteId,
    })
  } catch (error) {
    console.error('Erro ao processar aceite do convite:', error)
    return NextResponse.json({ error: 'Erro ao processar o aceite' }, { status: 500 })
  } finally {
    client.release()
  }
}

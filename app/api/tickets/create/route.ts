import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      name,
      email,
      subject,
      category,
      priority,
      message,
      createdAt,
      status,
    } = body

    // Validações
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Campos obrigatórios não preenchidos' },
        { status: 400 }
      )
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      )
    }

    // Criar ticket
    const ticket = {
      id: `TICKET_${Date.now()}`,
      ticketNumber: Math.floor(100000 + Math.random() * 900000).toString(), // Número de 6 dígitos
      customer: {
        name,
        email,
      },
      subject,
      category: category || 'suporte-tecnico',
      priority: priority || 'normal',
      message,
      status: status || 'open',
      createdAt: createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      responses: [],
      metadata: {
        userAgent: request.headers.get('user-agent'),
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      }
    }

    // Log para desenvolvimento
    console.log('=== NOVO TICKET CRIADO ===')
    console.log(JSON.stringify(ticket, null, 2))
    console.log('==========================')

    // TODO: Salvar no banco de dados
    // Exemplo: await db.tickets.create(ticket)

    // TODO: Enviar email de confirmação para o cliente
    // await sendTicketConfirmationEmail(ticket)

    // TODO: Notificar equipe de suporte
    // await notifySupportTeam(ticket)

    // TODO: Integrar com sistema de tickets (Zendesk, Freshdesk, etc)
    // await createTicketInExternalSystem(ticket)

    return NextResponse.json({
      success: true,
      message: 'Ticket criado com sucesso',
      ticket: {
        id: ticket.id,
        ticketNumber: ticket.ticketNumber,
        status: ticket.status,
        createdAt: ticket.createdAt,
      }
    })

  } catch (error: any) {
    console.error('Erro ao criar ticket:', error)
    return NextResponse.json(
      { 
        error: 'Erro ao processar ticket',
        details: error.message 
      },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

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

    // Enviar email de notificação para equipe de suporte
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_SERVER,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      })

      // Email para equipe de suporte
      await transporter.sendMail({
        from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_USER}>`,
        to: process.env.SMTP_SUPPORT_EMAIL || 'suporte@emitemax.com.br',
        replyTo: email,
        subject: `[Ticket #${ticket.ticketNumber}] ${subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">Novo Ticket de Suporte #${ticket.ticketNumber}</h2>
            
            <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Nome do Cliente:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Categoria:</strong> ${category || 'suporte-tecnico'}</p>
              <p><strong>Prioridade:</strong> ${priority || 'normal'}</p>
              <p><strong>Status:</strong> ${status || 'open'}</p>
            </div>
            
            <div style="margin: 20px 0;">
              <h3 style="color: #374151;">Assunto:</h3>
              <p style="background-color: #ffffff; padding: 15px; border-left: 4px solid #2563eb; border-radius: 4px;">
                ${subject}
              </p>
            </div>

            <div style="margin: 20px 0;">
              <h3 style="color: #374151;">Mensagem:</h3>
              <p style="background-color: #ffffff; padding: 15px; border-left: 4px solid #2563eb; border-radius: 4px;">
                ${message.replace(/\n/g, '<br>')}
              </p>
            </div>
            
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
            
            <p style="color: #6b7280; font-size: 12px;">
              Ticket criado via formulário de suporte do site EmiteMax<br>
              Data: ${new Date(ticket.createdAt).toLocaleString('pt-BR')}<br>
              IP: ${ticket.metadata.ipAddress}
            </p>
          </div>
        `,
      })

      // Email de confirmação para o cliente
      await transporter.sendMail({
        from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_USER}>`,
        to: email,
        subject: `Ticket #${ticket.ticketNumber} recebido - EmiteMax`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">Seu ticket foi recebido!</h2>
            
            <p>Olá, ${name}!</p>
            
            <p>Recebemos seu ticket de suporte e nossa equipe já está trabalhando para ajudá-lo.</p>
            
            <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Número do Ticket:</strong> #${ticket.ticketNumber}</p>
              <p><strong>Assunto:</strong> ${subject}</p>
              <p><strong>Status:</strong> Em análise</p>
              <p><strong>Prioridade:</strong> ${priority || 'normal'}</p>
            </div>
            
            <p>Você receberá uma resposta em breve no email cadastrado.</p>
            
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
            
            <p style="color: #6b7280; font-size: 12px;">
              EmiteMax - Sistema de Emissão de Notas Fiscais<br>
              Este é um email automático, não responda.
            </p>
          </div>
        `,
      })

      console.log('Emails de ticket enviados com sucesso')
    } catch (emailError) {
      console.error('Erro ao enviar emails do ticket:', emailError)
      // Não falhar a criação do ticket se o email falhar
    }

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

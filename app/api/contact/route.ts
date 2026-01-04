import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { nome, email, telefone, empresa, mensagem } = await request.json()

    // Validação básica
    if (!nome || !email || !mensagem) {
      return NextResponse.json(
        { error: 'Nome, email e mensagem são obrigatórios' },
        { status: 400 }
      )
    }

    // Configurar transporter do Nodemailer
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_SERVER,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })

    // Configurar email
    const mailOptions = {
      from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_TO_EMAIL || 'contato@emitemax.com.br',
      replyTo: email,
      subject: `Novo contato de ${nome} - EmiteMax Site`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Novo Contato do Site EmiteMax</h2>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Nome:</strong> ${nome}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Telefone:</strong> ${telefone || 'Não informado'}</p>
            <p><strong>Empresa:</strong> ${empresa || 'Não informada'}</p>
          </div>
          
          <div style="margin: 20px 0;">
            <h3 style="color: #374151;">Mensagem:</h3>
            <p style="background-color: #ffffff; padding: 15px; border-left: 4px solid #2563eb; border-radius: 4px;">
              ${mensagem.replace(/\n/g, '<br>')}
            </p>
          </div>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
          
          <p style="color: #6b7280; font-size: 12px;">
            Este email foi enviado através do formulário de contato do site EmiteMax<br>
            Data: ${new Date().toLocaleString('pt-BR')}
          </p>
        </div>
      `,
    }

    // Enviar email
    await transporter.sendMail(mailOptions)

    return NextResponse.json({ 
      success: true,
      message: 'Email enviado com sucesso!' 
    })

  } catch (error) {
    console.error('Erro ao enviar email:', error)
    return NextResponse.json(
      { 
        error: 'Erro ao enviar email. Tente novamente mais tarde.',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      },
      { status: 500 }
    )
  }
}

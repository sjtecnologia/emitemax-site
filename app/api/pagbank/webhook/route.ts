import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// Webhook para receber notificações do PagBank sobre mudanças nas assinaturas
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    console.log('Webhook PagBank recebido:', JSON.stringify(body, null, 2))

    // Aqui você pode processar diferentes tipos de notificações:
    // - subscription.created: Nova assinatura criada
    // - subscription.cancelled: Assinatura cancelada
    // - subscription.suspended: Assinatura suspensa
    // - subscription.activated: Assinatura ativada
    // - charge.paid: Cobrança paga
    // - charge.failed: Cobrança falhou

    const { event, data } = body

    switch (event) {
      case 'subscription.created':
        console.log('Nova assinatura criada:', data.id)
        // TODO: Salvar assinatura no banco de dados
        // TODO: Enviar email de confirmação para o cliente
        break

      case 'subscription.activated':
        console.log('Assinatura ativada:', data.id)
        // TODO: Ativar acesso do cliente ao sistema
        break

      case 'subscription.cancelled':
        console.log('Assinatura cancelada:', data.id)
        // TODO: Desativar acesso do cliente
        // TODO: Enviar email de cancelamento
        break

      case 'subscription.suspended':
        console.log('Assinatura suspensa:', data.id)
        // TODO: Suspender acesso do cliente
        // TODO: Enviar email de suspensão
        break

      case 'charge.paid':
        console.log('Cobrança paga:', data.id)
        // TODO: Registrar pagamento
        // TODO: Enviar recibo por email
        break

      case 'charge.failed':
        console.log('Cobrança falhou:', data.id)
        // TODO: Notificar cliente sobre falha no pagamento
        // TODO: Tentar cobrar novamente ou suspender assinatura
        break

      default:
        console.log('Evento não tratado:', event)
    }

    // Sempre retornar 200 para o PagBank confirmar que recebemos a notificação
    return NextResponse.json({ received: true })
  } catch (error: any) {
    console.error('Erro ao processar webhook:', error.message)
    
    // Mesmo com erro, retornar 200 para evitar reenvios
    return NextResponse.json({ error: error.message }, { status: 200 })
  }
}

// Endpoint para verificar se o webhook está funcionando
export async function GET() {
  return NextResponse.json({
    status: 'active',
    message: 'Webhook PagBank está ativo e pronto para receber notificações',
  })
}

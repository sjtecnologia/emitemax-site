import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { planId, customer } = body;
    
    console.log('Iniciando checkout para:', customer.email, 'Plano:', planId);
    
    // Como a API de criação de assinatura pendente exige token de cartão em alguns casos,
    // usaremos o fluxo de redirecionamento direto para o Link do Plano (Checkout Pro).
    // Isso é mais robusto e seguro.
    
    // Construção do link de checkout oficial
    // É possível pré-preencher o email adicionando o parâmetro payer_email
    const checkoutUrl = `https://www.mercadopago.com.br/subscriptions/checkout?preapproval_plan_id=${planId}&payer_email=${customer.email}`;
    
    // Aqui você poderia salvar o "lead" ou "tentativa de assinatura" no seu banco de dados
    // db.subscriptions.create({ email: customer.email, planId, status: 'initiated' })
    
    return NextResponse.json({
      success: true,
      init_point: checkoutUrl, 
      id: 'pending_checkout' // ID temporário já que não criamos a sub ainda
    })
  } catch (error: any) {
    console.error('Erro ao gerar link:', error)
    return NextResponse.json(
      { error: 'Erro ao gerar link de pagamento', details: error.message || error },
      { status: 500 }
    )
  }
}

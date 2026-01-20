import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// Endpoint temporário que gera link de checkout
// Este endpoint será usado até sua conta ser aprovada para API
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Por enquanto, retorna instruções para o usuário
    return NextResponse.json({
      success: false,
      message: 'API de Assinaturas ainda não disponível',
      instructions: 'Sua conta PagBank precisa de aprovação para usar a API de Assinaturas. Entre em contato com o suporte PagBank.',
      contact_url: 'https://app.pipefy.com/public/form/sBlh9Nq6'
    }, { status: 403 })
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Erro ao processar solicitação', details: error.message },
      { status: 500 }
    )
  }
}

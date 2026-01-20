import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'
import type { PagBankSubscriptionRequest } from '@/types/payment'

export const dynamic = 'force-dynamic'

const PAGBANK_API_URL = process.env.PAGBANK_API_URL || 'https://sandbox.api.pagseguro.com'
const PAGBANK_TOKEN = process.env.PAGBANK_TOKEN

// Criar uma nova assinatura
export async function POST(request: NextRequest) {
  try {
    const body: PagBankSubscriptionRequest = await request.json()

    if (!PAGBANK_TOKEN) {
      return NextResponse.json(
        { error: 'Configuração do PagBank não encontrada' },
        { status: 500 }
      )
    }

    // Criar assinatura no PagBank
    const response = await axios.post(
      `${PAGBANK_API_URL}/recurring/subscriptions`,
      body,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${PAGBANK_TOKEN}`,
          'User-Agent': 'EmiteMax/1.0',
          'Accept': 'application/json',
        },
      }
    )

    return NextResponse.json(response.data)
  } catch (error: any) {
    console.error('Erro ao criar assinatura:', error.response?.data || error.message)
    
    // Verificar se é erro de Cloudflare
    if (error.response?.data && typeof error.response.data === 'string' && error.response.data.includes('Cloudflare')) {
      return NextResponse.json(
        {
          error: 'Serviço temporariamente indisponível',
          details: 'O PagBank está com proteção ativa. Por favor, tente novamente em alguns instantes ou entre em contato com o suporte.',
          code: 'CLOUDFLARE_BLOCK'
        },
        { status: 503 }
      )
    }
    
    return NextResponse.json(
      {
        error: 'Erro ao criar assinatura',
        details: error.response?.data || error.message,
      },
      { status: error.response?.status || 500 }
    )
  }
}

// Buscar assinaturas
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const subscriptionId = searchParams.get('id')

    if (!PAGBANK_TOKEN) {
      return NextResponse.json(
        { error: 'Configuração do PagBank não encontrada' },
        { status: 500 }
      )
    }

    let url = `${PAGBANK_API_URL}/recurring/subscriptions`
    if (subscriptionId) {
      url += `/${subscriptionId}`
    }

    const response = await axios.get(url, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${PAGBANK_TOKEN}`,
        'User-Agent': 'EmiteMax/1.0',
        'Accept': 'application/json',
      },
    })

    return NextResponse.json(response.data)
  } catch (error: any) {
    console.error('Erro ao buscar assinatura:', error.response?.data || error.message)
    
    return NextResponse.json(
      {
        error: 'Erro ao buscar assinatura',
        details: error.response?.data || error.message,
      },
      { status: error.response?.status || 500 }
    )
  }
}

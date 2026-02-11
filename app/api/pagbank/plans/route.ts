import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

export const dynamic = 'force-dynamic'

const PAGBANK_API_URL = process.env.PAGBANK_API_URL || 'https://sandbox.api.pagseguro.com'
const PAGBANK_TOKEN = process.env.PAGBANK_TOKEN

// Nota: Rota mantida para compatibilidade, mas não está em uso
// Sistema utiliza Mercado Pago como gateway de pagamento principal

// Criar um plano de assinatura no PagBank
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { planId, name, amount, interval } = body

    if (!PAGBANK_TOKEN) {
      return NextResponse.json(
        { error: 'Configuração do PagBank não encontrada' },
        { status: 500 }
      )
    }

    // Criar plano no PagBank
    const response = await axios.post(
      `${PAGBANK_API_URL}/recurring/plans`,
      {
        reference_id: planId,
        name: name,
        amount: {
          value: amount, // valor em centavos
          currency: 'BRL',
        },
        interval: {
          unit: interval.unit || 'MONTH',
          length: interval.length || 1,
        },
        charges: 0, // 0 = ilimitado
      },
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
    console.error('Erro ao criar plano:', error.response?.data || error.message)
    
    return NextResponse.json(
      {
        error: 'Erro ao criar plano de assinatura',
        details: error.response?.data || error.message,
      },
      { status: error.response?.status || 500 }
    )
  }
}

// Listar planos existentes
export async function GET() {
  try {
    if (!PAGBANK_TOKEN) {
      return NextResponse.json(
        { error: 'Configuração do PagBank não encontrada' },
        { status: 500 }
      )
    }

    const response = await axios.get(`${PAGBANK_API_URL}/recurring/plans`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${PAGBANK_TOKEN}`,
        'User-Agent': 'EmiteMax/1.0',
        'Accept': 'application/json',
      },
    })

    return NextResponse.json(response.data)
  } catch (error: any) {
    console.error('Erro ao listar planos:', error.response?.data || error.message)
    
    return NextResponse.json(
      {
        error: 'Erro ao listar planos',
        details: error.response?.data || error.message,
      },
      { status: error.response?.status || 500 }
    )
  }
}

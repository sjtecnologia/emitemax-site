import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

export const dynamic = 'force-dynamic'

const API_URL = 'https://sandbox.api.assinaturas.pagseguro.com'
const TOKEN = process.env.PAGBANK_TOKEN

// Criar uma nova assinatura vinculada a um plano
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!TOKEN) {
      return NextResponse.json(
        { error: 'Token do PagBank não configurado' },
        { status: 500 }
      )
    }

    // Criar assinatura no PagBank
    const response = await axios.post(
      `${API_URL}/subscriptions`,
      {
        plan: {
          id: body.planId
        },
        customer: {
          name: body.customer.name,
          email: body.customer.email,
          tax_id: body.customer.tax_id,
          phone: {
            country: '55',
            area: body.customer.phone.area,
            number: body.customer.phone.number,
            type: 'MOBILE'
          }
        },
        payment_method: {
          type: 'CREDIT_CARD',
          card: {
            number: body.payment_method.card.number,
            exp_month: body.payment_method.card.exp_month,
            exp_year: body.payment_method.card.exp_year,
            security_code: body.payment_method.card.security_code,
            holder: {
              name: body.payment_method.card.holder.name
            },
            billing_address: {
              street: body.billing_address.street,
              number: body.billing_address.number,
              complement: body.billing_address.complement || '',
              locality: body.billing_address.locality,
              city: body.billing_address.city,
              region_code: body.billing_address.region_code,
              country: 'BRA',
              postal_code: body.billing_address.postal_code
            }
          }
        }
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${TOKEN}`
        }
      }
    )

    return NextResponse.json({
      success: true,
      subscription: response.data
    })
  } catch (error: any) {
    console.error('Erro ao criar assinatura:', error.response?.data || error.message)
    
    if (error.response) {
      return NextResponse.json(
        {
          error: error.response.data?.message || 'Erro ao processar assinatura',
          details: error.response.data,
          code: error.response.data?.error || 'SUBSCRIPTION_ERROR'
        },
        { status: error.response.status }
      )
    }

    return NextResponse.json(
      { error: 'Erro ao criar assinatura', details: error.message },
      { status: 500 }
    )
  }
}

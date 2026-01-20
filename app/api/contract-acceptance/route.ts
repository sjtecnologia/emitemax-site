import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(request: NextRequest) {
  const client = await pool.connect()
  
  try {
    const body = await request.json()
    
    const {
      customerData,
      planData,
      acceptanceDate,
      ipAddress,
      userAgent,
      contractVersion,
    } = body

    // Validações básicas
    if (!customerData?.email || !planData?.id) {
      return NextResponse.json(
        { error: 'Dados incompletos' },
        { status: 400 }
      )
    }

    // Gerar ID único
    const acceptanceId = `CONTRACT_${Date.now()}`

    // Preparar dados para inserção
    const contractAcceptance = {
      acceptanceId,
      customerName: customerData.name,
      customerEmail: customerData.email,
      customerCpfCnpj: customerData.cpfCnpj?.replace(/\D/g, ''),
      customerPhone: customerData.phone?.replace(/\D/g, ''),
      customerStreet: customerData.street,
      customerNumber: customerData.number,
      customerComplement: customerData.complement || null,
      customerNeighborhood: customerData.neighborhood,
      customerCity: customerData.city,
      customerState: customerData.state,
      customerCep: customerData.cep?.replace(/\D/g, ''),
      planId: planData.id,
      planName: planData.name,
      planPrice: planData.price,
      planPeriod: planData.period,
      planMercadopagoId: planData.mercadopagoId,
      acceptanceDate: acceptanceDate || new Date().toISOString(),
      ipAddress: ipAddress || 'unknown',
      userAgent: userAgent || 'unknown',
      contractVersion: contractVersion || '1.0',
      source: 'emitemax-website',
    }

    // Inserir no banco de dados
    const query = `
      INSERT INTO contract_acceptances (
        acceptance_id, customer_name, customer_email, customer_cpf_cnpj, 
        customer_phone, customer_street, customer_number, customer_complement,
        customer_neighborhood, customer_city, customer_state, customer_cep,
        plan_id, plan_name, plan_price, plan_period, plan_mercadopago_id,
        acceptance_date, ip_address, user_agent, contract_version, source
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22
      ) RETURNING id
    `

    const values = [
      contractAcceptance.acceptanceId,
      contractAcceptance.customerName,
      contractAcceptance.customerEmail,
      contractAcceptance.customerCpfCnpj,
      contractAcceptance.customerPhone,
      contractAcceptance.customerStreet,
      contractAcceptance.customerNumber,
      contractAcceptance.customerComplement,
      contractAcceptance.customerNeighborhood,
      contractAcceptance.customerCity,
      contractAcceptance.customerState,
      contractAcceptance.customerCep,
      contractAcceptance.planId,
      contractAcceptance.planName,
      contractAcceptance.planPrice,
      contractAcceptance.planPeriod,
      contractAcceptance.planMercadopagoId,
      contractAcceptance.acceptanceDate,
      contractAcceptance.ipAddress,
      contractAcceptance.userAgent,
      contractAcceptance.contractVersion,
      contractAcceptance.source,
    ]

    const result = await client.query(query, values)

    console.log('=== ACEITE DE CONTRATO REGISTRADO NO BANCO ===')
    console.log(`ID: ${acceptanceId}`)
    console.log(`Cliente: ${contractAcceptance.customerName} (${contractAcceptance.customerEmail})`)
    console.log(`Plano: ${contractAcceptance.planName} - R$ ${contractAcceptance.planPrice}`)
    console.log(`IP: ${contractAcceptance.ipAddress}`)
    console.log(`Data: ${contractAcceptance.acceptanceDate}`)
    console.log('==============================================')

    // TODO: Enviar email de confirmação para o cliente
    // await sendContractAcceptanceEmail(contractAcceptance)

    return NextResponse.json({
      success: true,
      message: 'Aceite registrado com sucesso no banco de dados',
      acceptanceId: contractAcceptance.acceptanceId,
      dbId: result.rows[0].id,
    })

  } catch (error: any) {
    console.error('❌ Erro ao registrar aceite do contrato:', error)
    return NextResponse.json(
      { 
        error: 'Erro ao processar aceite do contrato',
        details: error.message 
      },
      { status: 500 }
    )
  } finally {
    client.release()
  }
}

#!/usr/bin/env node
require('dotenv').config({ path: '.env.local' })
const axios = require('axios')

const API_URL = 'https://sandbox.api.assinaturas.pagseguro.com/plans'
const TOKEN = process.env.PAGBANK_TOKEN

// Configuração dos 5 planos no formato correto da API
const planos = [
  {
    reference_id: 'plano-basico',
    name: 'Pacote Básico EmiteMax',
    description: 'Ideal para pequenas empresas - 50 NFe/mês',
    amount: {
      value: 6000, // em centavos (R$ 60,00)
      currency: 'BRL'
    },
    interval: {
      unit: 'MONTH',
      length: 1
    },
    trial: {
      enabled: false,
      hold_setup_fee: false
    },
    payment_method: ['CREDIT_CARD'],
    editable: true
  },
  {
    reference_id: 'plano-intermediario',
    name: 'Pacote Intermediário EmiteMax',
    description: 'Para pequenas empresas - 100 NFe/mês',
    amount: {
      value: 7000, // em centavos (R$ 70,00)
      currency: 'BRL'
    },
    interval: {
      unit: 'MONTH',
      length: 1
    },
    trial: {
      enabled: false,
      hold_setup_fee: false
    },
    payment_method: ['CREDIT_CARD'],
    editable: true
  },
  {
    reference_id: 'plano-profissional',
    name: 'Pacote Profissional EmiteMax',
    description: 'Para empresas em crescimento - 250 NFe/mês',
    amount: {
      value: 8000, // em centavos (R$ 80,00)
      currency: 'BRL'
    },
    interval: {
      unit: 'MONTH',
      length: 1
    },
    trial: {
      enabled: false,
      hold_setup_fee: false
    },
    payment_method: ['CREDIT_CARD'],
    editable: true
  },
  {
    reference_id: 'plano-empresarial',
    name: 'Pacote Empresarial EmiteMax',
    description: 'Para médias empresas - 500 NFe/mês',
    amount: {
      value: 14000, // em centavos (R$ 140,00)
      currency: 'BRL'
    },
    interval: {
      unit: 'MONTH',
      length: 1
    },
    trial: {
      enabled: false,
      hold_setup_fee: false
    },
    payment_method: ['CREDIT_CARD'],
    editable: true
  },
  {
    reference_id: 'plano-ilimitado',
    name: 'Pacote Ilimitado EmiteMax',
    description: 'Solução completa - NFe Ilimitadas',
    amount: {
      value: 30000, // em centavos (R$ 300,00)
      currency: 'BRL'
    },
    interval: {
      unit: 'MONTH',
      length: 1
    },
    trial: {
      enabled: false,
      hold_setup_fee: false
    },
    payment_method: ['CREDIT_CARD'],
    editable: true
  }
]

async function criarPlano(plano) {
  try {
    console.log(`\n📋 Criando plano: ${plano.name}`)
    console.log(`   Valor: R$ ${(plano.amount.value / 100).toFixed(2)}`)
    
    const response = await axios.post(API_URL, plano, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${TOKEN}`
      }
    })

    console.log(`   ✅ Criado com sucesso!`)
    console.log(`   📝 ID do Plano: ${response.data.id}`)
    console.log(`   🔗 URL: https://sandbox.pagseguro.uol.com.br/checkout/subscription/plan/${response.data.id}`)
    
    return {
      nome: plano.name,
      reference_id: plano.reference_id,
      id: response.data.id,
      url: `https://sandbox.pagseguro.uol.com.br/checkout/subscription/plan/${response.data.id}`
    }
  } catch (error) {
    console.error(`   ❌ Erro ao criar plano: ${plano.name}`)
    
    if (error.response) {
      console.error(`   Status: ${error.response.status}`)
      console.error(`   Dados:`, JSON.stringify(error.response.data, null, 2))
    } else {
      console.error(`   Erro:`, error.message)
    }
    
    return null
  }
}

async function main() {
  console.log('🚀 Criando planos no PagBank API de Assinaturas\n')
  console.log(`📡 Endpoint: ${API_URL}`)
  console.log(`🔑 Token: ${TOKEN.substring(0, 20)}...`)
  
  if (!TOKEN) {
    console.error('\n❌ ERRO: Token do PagBank não encontrado no .env.local')
    process.exit(1)
  }

  const resultados = []

  for (const plano of planos) {
    const resultado = await criarPlano(plano)
    if (resultado) {
      resultados.push(resultado)
    }
    // Aguarda 1 segundo entre as requisições
    await new Promise(resolve => setTimeout(resolve, 1000))
  }

  if (resultados.length > 0) {
    console.log('\n\n✅ RESUMO DOS PLANOS CRIADOS:\n')
    console.log('═'.repeat(80))
    
    resultados.forEach(r => {
      console.log(`\n${r.nome}`)
      console.log(`  ID: ${r.id}`)
      console.log(`  URL: ${r.url}`)
    })
    
    console.log('\n═'.repeat(80))
    console.log('\n📋 COPIE E ATUALIZE NO app/precos/page.tsx:\n')
    
    resultados.forEach(r => {
      const refMap = {
        'plano-basico': 'Básico',
        'plano-intermediario': 'Intermediário',
        'plano-profissional': 'Profissional',
        'plano-empresarial': 'Empresarial',
        'plano-ilimitado': 'Ilimitado'
      }
      
      console.log(`// Plano ${refMap[r.reference_id]}`)
      console.log(`pagbankId: '${r.id}',`)
      console.log(`pagbankUrl: '${r.url}',\n`)
    })
  } else {
    console.log('\n❌ Nenhum plano foi criado com sucesso.')
  }
}

main().catch(error => {
  console.error('\n❌ Erro fatal:', error.message)
  process.exit(1)
})

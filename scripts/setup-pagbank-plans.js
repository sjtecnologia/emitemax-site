#!/usr/bin/env node

/**
 * Script para criar os planos de assinatura no PagBank
 * Execute: node scripts/setup-pagbank-plans.js
 */

const axios = require('axios')
require('dotenv').config({ path: '.env.local' })

const PAGBANK_API_URL = process.env.PAGBANK_API_URL || 'https://sandbox.api.pagseguro.com'
const PAGBANK_TOKEN = process.env.PAGBANK_TOKEN

const planos = [
  {
    reference_id: 'plano-basico',
    name: 'Pacote Básico - EmiteMax',
    description: 'Plano básico com 50 NFe/mês',
    amount: {
      value: 6000, // R$ 60,00 em centavos
      currency: 'BRL',
    },
    interval: {
      unit: 'MONTH',
      length: 1,
    },
    charges: 0, // 0 = ilimitado
  },
  {
    reference_id: 'plano-intermediario',
    name: 'Pacote Intermediário - EmiteMax',
    description: 'Plano intermediário com 100 NFe/mês',
    amount: {
      value: 7000, // R$ 70,00 em centavos
      currency: 'BRL',
    },
    interval: {
      unit: 'MONTH',
      length: 1,
    },
    charges: 0,
  },
  {
    reference_id: 'plano-profissional',
    name: 'Pacote Profissional - EmiteMax',
    description: 'Plano profissional com 250 NFe/mês',
    amount: {
      value: 8000, // R$ 80,00 em centavos
      currency: 'BRL',
    },
    interval: {
      unit: 'MONTH',
      length: 1,
    },
    charges: 0,
  },
  {
    reference_id: 'plano-empresarial',
    name: 'Pacote Empresarial - EmiteMax',
    description: 'Plano empresarial com 500 NFe/mês',
    amount: {
      value: 14000, // R$ 140,00 em centavos
      currency: 'BRL',
    },
    interval: {
      unit: 'MONTH',
      length: 1,
    },
    charges: 0,
  },
  {
    reference_id: 'plano-ilimitado',
    name: 'Pacote Ilimitado - EmiteMax',
    description: 'Plano ilimitado com NFe ilimitadas',
    amount: {
      value: 30000, // R$ 300,00 em centavos
      currency: 'BRL',
    },
    interval: {
      unit: 'MONTH',
      length: 1,
    },
    charges: 0,
  },
]

async function criarPlano(plano) {
  try {
    console.log(`\n📦 Criando plano: ${plano.name}...`)
    
    const response = await axios.post(
      `${PAGBANK_API_URL}/recurring/plans`,
      plano,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${PAGBANK_TOKEN}`,
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
          'Accept': 'application/json',
        },
      }
    )

    console.log(`✅ Plano criado com sucesso!`)
    console.log(`   ID: ${response.data.id}`)
    console.log(`   Status: ${response.data.status}`)
    
    return response.data
  } catch (error) {
    if (error.response?.data?.error_messages) {
      const errors = error.response.data.error_messages
      console.error(`❌ Erro ao criar plano:`)
      errors.forEach(err => {
        console.error(`   - ${err.description}`)
      })
    } else {
      console.error(`❌ Erro ao criar plano: ${error.message}`)
    }
    return null
  }
}

async function listarPlanos() {
  try {
    console.log('\n📋 Listando planos existentes...')
    
    const response = await axios.get(
      `${PAGBANK_API_URL}/recurring/plans`,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${PAGBANK_TOKEN}`,
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
          'Accept': 'application/json',
        },
      }
    )

    if (response.data.plans && response.data.plans.length > 0) {
      console.log(`\n✅ Encontrados ${response.data.plans.length} planos:`)
      response.data.plans.forEach(plan => {
        console.log(`   - ${plan.name} (ID: ${plan.id})`)
        console.log(`     Valor: R$ ${(plan.amount.value / 100).toFixed(2)}`)
        console.log(`     Status: ${plan.status}`)
      })
    } else {
      console.log('   Nenhum plano encontrado.')
    }
    
    return response.data.plans || []
  } catch (error) {
    console.error(`❌ Erro ao listar planos: ${error.message}`)
    return []
  }
}

async function main() {
  console.log('🚀 Setup PagBank - Criação de Planos')
  console.log('=====================================')
  
  if (!PAGBANK_TOKEN) {
    console.error('\n❌ ERRO: PAGBANK_TOKEN não configurado!')
    console.error('   Configure o token no arquivo .env.local')
    process.exit(1)
  }

  console.log(`\n🔑 Token configurado: ${PAGBANK_TOKEN.substring(0, 10)}...`)
  console.log(`🌐 API URL: ${PAGBANK_API_URL}`)

  // Listar planos existentes
  const planosExistentes = await listarPlanos()

  // Perguntar se deseja criar novos planos
  console.log('\n❓ Deseja criar os planos do EmiteMax no PagBank?')
  console.log('   Pressione Ctrl+C para cancelar ou aguarde 5 segundos...')
  
  await new Promise(resolve => setTimeout(resolve, 5000))

  // Criar cada plano
  console.log('\n📦 Criando planos...')
  const resultados = []
  
  for (const plano of planos) {
    // Verificar se o plano já existe
    const existe = planosExistentes.find(p => p.reference_id === plano.reference_id)
    
    if (existe) {
      console.log(`\n⚠️  Plano "${plano.name}" já existe (ID: ${existe.id})`)
      resultados.push(existe)
      continue
    }
    
    const resultado = await criarPlano(plano)
    if (resultado) {
      resultados.push(resultado)
    }
    
    // Aguardar um pouco entre as requisições
    await new Promise(resolve => setTimeout(resolve, 1000))
  }

  // Resumo
  console.log('\n📊 RESUMO')
  console.log('==========')
  console.log(`✅ Planos criados com sucesso: ${resultados.length}`)
  console.log(`❌ Falhas: ${planos.length - resultados.length}`)
  
  if (resultados.length > 0) {
    console.log('\n✨ Planos criados:')
    resultados.forEach(plano => {
      console.log(`   - ${plano.name}`)
      console.log(`     ID: ${plano.id}`)
      console.log(`     Reference ID: ${plano.reference_id}`)
    })
  }

  console.log('\n✅ Setup concluído!')
  console.log('   Você já pode testar as assinaturas no site.')
}

main().catch(error => {
  console.error('\n❌ Erro fatal:', error.message)
  process.exit(1)
})

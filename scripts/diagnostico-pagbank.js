#!/usr/bin/env node

/**
 * Script de diagnóstico para verificar a conexão com o PagBank
 */

const axios = require('axios')
require('dotenv').config({ path: '.env.local' })

const PAGBANK_API_URL = process.env.PAGBANK_API_URL || 'https://sandbox.api.pagseguro.com'
const PAGBANK_TOKEN = process.env.PAGBANK_TOKEN

console.log('🔍 Diagnóstico PagBank')
console.log('=====================\n')

console.log('📋 Configurações:')
console.log(`   Token: ${PAGBANK_TOKEN ? PAGBANK_TOKEN.substring(0, 20) + '...' : 'NÃO CONFIGURADO'}`)
console.log(`   API URL: ${PAGBANK_API_URL}`)
console.log(`   Token length: ${PAGBANK_TOKEN?.length || 0} caracteres\n`)

async function testarConexao() {
  if (!PAGBANK_TOKEN) {
    console.log('❌ ERRO: Token não configurado!')
    return
  }

  console.log('🔄 Testando conexão com PagBank...\n')

  // Teste 1: Verificar formato do token
  console.log('1️⃣ Verificando formato do token...')
  if (PAGBANK_TOKEN.length < 50) {
    console.log('⚠️  AVISO: Token parece muito curto')
  } else {
    console.log('✅ Formato parece OK\n')
  }

  // Teste 2: Tentar listar planos
  console.log('2️⃣ Tentando listar planos...')
  try {
    const response = await axios.get(
      `${PAGBANK_API_URL}/recurring/plans`,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${PAGBANK_TOKEN}`,
        },
        timeout: 10000,
      }
    )
    console.log('✅ Conexão bem-sucedida!')
    console.log(`   Planos encontrados: ${response.data.plans?.length || 0}\n`)
    
    if (response.data.plans && response.data.plans.length > 0) {
      console.log('📦 Planos existentes:')
      response.data.plans.forEach(plan => {
        console.log(`   - ${plan.name} (ID: ${plan.id})`)
      })
    }
  } catch (error) {
    console.log('❌ Erro na conexão\n')
    
    if (error.response) {
      console.log(`📊 Status HTTP: ${error.response.status}`)
      console.log(`📝 Mensagem: ${error.response.statusText}`)
      
      if (error.response.data) {
        console.log('\n📄 Detalhes do erro:')
        console.log(JSON.stringify(error.response.data, null, 2))
      }

      console.log('\n💡 Possíveis causas:')
      
      if (error.response.status === 403) {
        console.log('   • Token inválido ou expirado')
        console.log('   • Token não tem permissões necessárias')
        console.log('   • Ambiente incorreto (sandbox vs produção)')
        console.log('   • Conta PagBank não ativa ou verificada')
        console.log('\n📋 O que fazer:')
        console.log('   1. Verifique se o token foi copiado corretamente')
        console.log('   2. Gere um novo token em: https://pagseguro.uol.com.br/')
        console.log('   3. Vá em: Minha Conta > Preferências > Integrações')
        console.log('   4. Selecione "Sandbox" e copie o token gerado')
        console.log('   5. Cole no arquivo .env.local na variável PAGBANK_TOKEN')
      } else if (error.response.status === 401) {
        console.log('   • Token não está sendo enviado corretamente')
        console.log('   • Formato do header de autorização incorreto')
      } else if (error.response.status === 404) {
        console.log('   • URL da API incorreta')
        console.log('   • Endpoint não existe')
      } else {
        console.log('   • Erro desconhecido - verifique a documentação')
      }
    } else if (error.request) {
      console.log('❌ Sem resposta do servidor')
      console.log('\n💡 Possíveis causas:')
      console.log('   • Sem conexão com a internet')
      console.log('   • URL da API incorreta')
      console.log('   • Firewall bloqueando a conexão')
    } else {
      console.log(`❌ Erro: ${error.message}`)
    }
  }

  // Teste 3: Verificar se a API está online
  console.log('\n3️⃣ Verificando status da API...')
  try {
    const response = await axios.get('https://status.pagseguro.uol.com.br/')
    console.log('✅ API está online')
  } catch (error) {
    console.log('⚠️  Não foi possível verificar o status')
  }
}

console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')

testarConexao().catch(error => {
  console.error('\n❌ Erro fatal:', error.message)
  process.exit(1)
})

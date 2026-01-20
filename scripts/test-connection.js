#!/usr/bin/env node

/**
 * Script para testar conexão com o banco de dados PostgreSQL
 */

const { Pool } = require('pg')
const path = require('path')

// Carregar .env.local primeiro
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') })

console.log('🔍 Testando conexão com PostgreSQL...\n')
console.log('📋 Configurações:')
console.log(`   Host: ${process.env.DB_HOST}`)
console.log(`   Port: ${process.env.DB_PORT}`)
console.log(`   Database: ${process.env.DB_NAME}`)
console.log(`   User: ${process.env.DB_USER}`)
console.log(`   Password: ${process.env.DB_PASSWORD ? '***' + process.env.DB_PASSWORD.slice(-4) : 'não definida'}`)
console.log(`   SSL: ${process.env.DB_SSL}`)
console.log()

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === 'true' ? {
    rejectUnauthorized: false
  } : false,
  connectionTimeoutMillis: 5000,
})

async function testConnection() {
  let client

  try {
    console.log('🔌 Tentando conectar...')
    client = await pool.connect()
    console.log('✅ Conectado com sucesso!')

    // Testar query simples
    console.log('\n📊 Testando query...')
    const result = await client.query('SELECT NOW() as current_time, version() as pg_version')
    console.log('✅ Query executada com sucesso!')
    console.log(`   Hora do servidor: ${result.rows[0].current_time}`)
    console.log(`   Versão PostgreSQL: ${result.rows[0].pg_version.split('\n')[0]}`)

    // Listar tabelas existentes
    console.log('\n📋 Tabelas existentes:')
    const tables = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name
    `)
    
    if (tables.rows.length > 0) {
      tables.rows.forEach(row => {
        console.log(`   - ${row.table_name}`)
      })
    } else {
      console.log('   (nenhuma tabela pública encontrada)')
    }

    // Verificar se contract_acceptances existe
    const hasTable = tables.rows.some(row => row.table_name === 'contract_acceptances')
    console.log(`\n❓ Tabela contract_acceptances existe? ${hasTable ? '✅ Sim' : '❌ Não'}`)

    console.log('\n🎉 Teste concluído com sucesso!')

  } catch (error) {
    console.error('\n❌ Erro na conexão:', error.message)
    console.error('\n🔧 Possíveis soluções:')
    console.error('   1. Verifique se a senha está correta no .env.local')
    console.error('   2. Verifique se o usuário "postgres" existe no banco')
    console.error('   3. Verifique se o Security Group da AWS permite conexões da sua IP')
    console.error('   4. Tente usar outro usuário (pode haver um usuário master diferente)')
    console.error('   5. Verifique se o banco de dados "sjtnfe" existe')
    
    if (error.code === '28P01') {
      console.error('\n⚠️  Erro específico: Senha incorreta ou usuário não existe')
    } else if (error.code === 'ETIMEDOUT') {
      console.error('\n⚠️  Erro específico: Timeout - verifique firewall/Security Group')
    } else if (error.code === 'ENOTFOUND') {
      console.error('\n⚠️  Erro específico: Host não encontrado - verifique o DB_HOST')
    }

    process.exit(1)
  } finally {
    if (client) client.release()
    await pool.end()
  }
}

testConnection()

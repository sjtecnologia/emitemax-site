#!/usr/bin/env node

/**
 * Script para conectar ao banco de dados PostgreSQL AWS via SSH
 * e criar a tabela de aceites de contrato
 * 
 * Uso:
 * 1. Configure as variáveis de ambiente no arquivo .env
 * 2. Execute: node scripts/setup-database.js
 */

const { Pool } = require('pg')
const fs = require('fs')
const path = require('path')

// Carregar .env.local primeiro, depois .env como fallback
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') })
require('dotenv').config({ path: path.join(__dirname, '..', '.env') })

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === 'true' ? {
    rejectUnauthorized: false
  } : false,
})

async function setupDatabase() {
  let client

  try {
    console.log('🔌 Conectando ao banco de dados PostgreSQL...')
    console.log(`Host: ${process.env.DB_HOST}`)
    console.log(`Database: ${process.env.DB_NAME}`)
    console.log(`User: ${process.env.DB_USER}`)
    
    client = await pool.connect()
    console.log('✅ Conectado ao banco de dados!')

    // Ler o arquivo SQL
    const sqlPath = path.join(__dirname, '..', 'database', 'create_tables.sql')
    const sql = fs.readFileSync(sqlPath, 'utf-8')

    console.log('\n📝 Executando script SQL...')
    await client.query(sql)
    console.log('✅ Tabela "contract_acceptances" criada com sucesso!')

    // Verificar se a tabela existe
    const checkTable = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'contract_acceptances'
    `)

    if (checkTable.rows.length > 0) {
      console.log('\n✅ Verificação: Tabela encontrada no banco de dados')
      
      // Listar colunas
      const columns = await client.query(`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_name = 'contract_acceptances'
        ORDER BY ordinal_position
      `)

      console.log('\n📋 Estrutura da tabela:')
      columns.rows.forEach(col => {
        console.log(`  - ${col.column_name}: ${col.data_type} ${col.is_nullable === 'NO' ? '(NOT NULL)' : ''}`)
      })
    } else {
      console.log('❌ Erro: Tabela não foi criada')
    }

    console.log('\n🎉 Setup concluído com sucesso!')

  } catch (error) {
    console.error('\n❌ Erro ao configurar banco de dados:', error.message)
    console.error(error)
    process.exit(1)
  } finally {
    if (client) client.release()
    await pool.end()
  }
}

setupDatabase()

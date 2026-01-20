import { Pool } from 'pg'

// Decodificar senha de Base64 (para evitar problemas com caracteres especiais)
const decodePassword = (base64: string | undefined): string => {
  if (!base64) return ''
  return Buffer.from(base64, 'base64').toString('utf-8')
}

// Configuração do pool de conexões PostgreSQL
// As credenciais estão no arquivo .env.local ou .env
const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: decodePassword(process.env.DB_PASSWORD_BASE64),
  ssl: {
    rejectUnauthorized: false, // AWS RDS requer SSL mas com certificado auto-assinado
  },
  max: 20, // Máximo de conexões no pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000, // Aumentado para 10 segundos
})

// Teste de conexão
pool.on('connect', () => {
  console.log('✅ Conectado ao banco de dados PostgreSQL')
})

pool.on('error', (err) => {
  console.error('❌ Erro no pool de conexões PostgreSQL:', err)
})

export default pool

const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

console.log('🔍 Testando conexão com PostgreSQL...\n');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: {
    rejectUnauthorized: false
  },
  connectionTimeoutMillis: 10000,
});

pool.query('SELECT current_database(), current_user, version()', (err, res) => {
  if (err) {
    console.error('❌ Erro de conexão:', err.message);
    console.error('Código de erro:', err.code);
    console.log('\n📋 Credenciais sendo usadas:');
    console.log('Host:', process.env.DB_HOST);
    console.log('Port:', process.env.DB_PORT);
    console.log('Database:', process.env.DB_NAME);
    console.log('User:', process.env.DB_USER);
    console.log('Password:', process.env.DB_PASSWORD ? `${process.env.DB_PASSWORD.substring(0, 3)}...${process.env.DB_PASSWORD.substring(process.env.DB_PASSWORD.length - 3)} (${process.env.DB_PASSWORD.length} caracteres)` : 'NÃO DEFINIDA');
    console.log('SSL:', 'Habilitado (rejectUnauthorized: false)');
    
    console.log('\n💡 Possíveis soluções:');
    console.log('1. Verifique se a senha está correta no RDS (pode ter sido alterada)');
    console.log('2. Verifique se o usuário "postgres" existe e tem permissões');
    console.log('3. Tente resetar a senha no AWS RDS Console');
    console.log('4. Considere criar um usuário específico para a aplicação');
  } else {
    console.log('✅ Conexão bem sucedida!\n');
    console.log('📊 Informações do banco:');
    console.log('Database:', res.rows[0].current_database);
    console.log('User:', res.rows[0].current_user);
    console.log('PostgreSQL Version:', res.rows[0].version.split(' on ')[0]);
    
    // Testar se a tabela existe
    pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'contract_acceptances'
      ) as table_exists
    `, (err2, res2) => {
      if (!err2) {
        console.log('Tabela contract_acceptances:', res2.rows[0].table_exists ? '✅ Existe' : '❌ Não existe');
      }
      pool.end();
    });
  }
});

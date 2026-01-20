const { Pool } = require('pg');

const pool = new Pool({
  host: 'nfe-database.cenw06664z53.us-east-1.rds.amazonaws.com',
  port: 5432,
  database: 'sjtnfe',
  user: 'postgres',
  password: Buffer.from('Z01HTSEjKU5XJG5IMXcod3JWSWRjbW41', 'base64').toString('utf-8'),
  ssl: { rejectUnauthorized: false }
});

console.log('🔍 Buscando tabelas no banco de dados...\n');

pool.query(`
  SELECT table_name, column_name, data_type, character_maximum_length
  FROM information_schema.columns 
  WHERE table_schema = 'public' 
  ORDER BY table_name, ordinal_position
`, (err, res) => {
  if (err) {
    console.error('❌ Erro:', err.message);
  } else {
    const tables = {};
    res.rows.forEach(row => {
      if (!tables[row.table_name]) tables[row.table_name] = [];
      const size = row.character_maximum_length ? `(${row.character_maximum_length})` : '';
      tables[row.table_name].push(`${row.column_name}: ${row.data_type}${size}`);
    });
    
    console.log(`📊 Total de tabelas encontradas: ${Object.keys(tables).length}\n`);
    
    Object.keys(tables).forEach(table => {
      console.log(`\n🔹 Tabela: ${table}`);
      console.log(`   Colunas: ${tables[table].length}`);
      tables[table].forEach(col => console.log(`   - ${col}`));
    });
  }
  pool.end();
});

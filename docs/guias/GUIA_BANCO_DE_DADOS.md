# Guia de Configuração do Banco de Dados PostgreSQL

## 📋 Pré-requisitos

- Acesso SSH ao servidor AWS (chave PEM)
- Credenciais do banco de dados PostgreSQL
- Node.js e npm instalados

## 🔧 Passo a Passo

### 1. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (se ainda não existir) e adicione:

```bash
# Banco de Dados PostgreSQL (API EmiteMax na AWS)
DB_HOST=seu-endpoint-rds.amazonaws.com
DB_PORT=5432
DB_NAME=emitemax
DB_USER=postgres
DB_PASSWORD=sua-senha-aqui
DB_SSL=true
```

**⚠️ IMPORTANTE:** Substitua os valores acima pelas credenciais reais do seu banco RDS na AWS.

### 2. Instalar Dependências

```bash
npm install pg @types/pg
```

✅ Já foi instalado!

### 3. Criar a Tabela no Banco de Dados

Você tem duas opções:

#### Opção A: Usar o script automatizado

```bash
node scripts/setup-database.js
```

Este script irá:
- ✅ Conectar ao banco de dados
- ✅ Criar a tabela `contract_acceptances`
- ✅ Verificar se foi criada corretamente
- ✅ Listar todas as colunas

#### Opção B: Executar SQL manualmente

Se preferir, você pode conectar ao banco via SSH e executar o SQL manualmente:

```bash
# 1. Conectar via SSH (se necessário)
ssh -i /Users/renato/Downloads/nfe-new-api-key.pem ec2-user@seu-servidor-aws

# 2. Conectar ao PostgreSQL
psql -h seu-endpoint-rds -U postgres -d emitemax

# 3. Executar o SQL
\i /caminho/para/database/create_tables.sql
```

Ou copie e cole o conteúdo de `database/create_tables.sql` diretamente no psql.

## 📊 Estrutura da Tabela

A tabela `contract_acceptances` contém:

### Campos de Identificação
- `id` - ID auto-incremento (chave primária)
- `acceptance_id` - ID único do aceite (formato: CONTRACT_timestamp)

### Dados do Cliente
- `customer_name` - Nome completo
- `customer_email` - Email
- `customer_cpf_cnpj` - CPF ou CNPJ (apenas números)
- `customer_phone` - Telefone (apenas números)
- `customer_street` - Rua
- `customer_number` - Número
- `customer_complement` - Complemento
- `customer_neighborhood` - Bairro
- `customer_city` - Cidade
- `customer_state` - Estado (UF)
- `customer_cep` - CEP (apenas números)

### Dados do Plano
- `plan_id` - ID do plano interno
- `plan_name` - Nome do plano
- `plan_price` - Preço (DECIMAL)
- `plan_period` - Período (mês/ano)
- `plan_mercadopago_id` - ID do plano no Mercado Pago

### Dados do Aceite
- `acceptance_date` - Data/hora do aceite
- `ip_address` - IP do cliente
- `user_agent` - Navegador/dispositivo
- `contract_version` - Versão do contrato (ex: 1.0)

### Metadados
- `created_at` - Data de criação do registro
- `updated_at` - Data da última atualização
- `source` - Origem (emitemax-website)

### Índices
- Email do cliente
- CPF/CNPJ do cliente
- Data de aceite
- ID do Mercado Pago

## 🧪 Testar a Conexão

Execute este comando para testar se a conexão está funcionando:

```bash
node -e "
const { Pool } = require('pg');
require('dotenv').config();
const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Erro:', err.message);
  } else {
    console.log('✅ Conectado! Data/hora do servidor:', res.rows[0].now);
  }
  pool.end();
});
"
```

## 🔍 Verificar Dados Gravados

Para verificar se os aceites estão sendo gravados:

```sql
-- Ver todos os aceites
SELECT * FROM contract_acceptances ORDER BY created_at DESC;

-- Contar aceites por dia
SELECT 
  DATE(acceptance_date) as dia,
  COUNT(*) as total_aceites
FROM contract_acceptances 
GROUP BY DATE(acceptance_date)
ORDER BY dia DESC;

-- Ver aceites de um cliente específico
SELECT * FROM contract_acceptances 
WHERE customer_email = 'email@exemplo.com';

-- Ver aceites por plano
SELECT 
  plan_name,
  COUNT(*) as total_aceites,
  SUM(plan_price) as receita_total
FROM contract_acceptances 
GROUP BY plan_name
ORDER BY total_aceites DESC;
```

## 🚀 Como Funciona

### Fluxo de Aceite:

1. Cliente preenche formulário → Steps 1, 2, 3
2. Cliente marca checkbox de aceite
3. Cliente clica em "Ir para Pagamento"
4. Frontend obtém IP real do cliente via API (`ipify.org`)
5. Frontend envia dados para `/api/contract-acceptance`
6. Backend valida dados
7. **Backend grava no PostgreSQL** ✅
8. Backend retorna `acceptanceId`
9. Frontend envia para Mercado Pago com `acceptanceId` nos metadados
10. Cliente é redirecionado para pagamento

### Logs:

No console do servidor você verá:

```
=== ACEITE DE CONTRATO REGISTRADO NO BANCO ===
ID: CONTRACT_1737325000000
Cliente: João Silva (joao@email.com)
Plano: Pacote Básico - R$ 60
IP: 192.168.1.1
Data: 2026-01-19T23:30:00.000Z
==============================================
```

## 🔐 Segurança

- ✅ IP real do cliente é capturado
- ✅ UserAgent do navegador é armazenado
- ✅ Data/hora com timezone
- ✅ SSL/TLS para conexão com banco
- ✅ Índices para busca rápida
- ✅ Validações no backend

## 📝 TODO - Melhorias Futuras

- [ ] Enviar email de confirmação ao cliente
- [ ] Gerar PDF do contrato aceito
- [ ] Salvar PDF no S3/Storage
- [ ] Criar API para consultar aceites
- [ ] Dashboard de análise de aceites
- [ ] Integração com CRM
- [ ] Auditoria e logs detalhados

## 🆘 Problemas Comuns

### Erro: "connect ECONNREFUSED"
- Verifique se o host está correto
- Verifique se a porta está aberta no Security Group da AWS
- Teste conectividade: `telnet seu-host 5432`

### Erro: "password authentication failed"
- Verifique usuário e senha no `.env`
- Verifique se o usuário tem permissões

### Erro: "relation contract_acceptances does not exist"
- Execute o script `setup-database.js`
- Ou crie a tabela manualmente com o SQL

### Erro: "SSL connection required"
- Certifique-se de ter `DB_SSL=true` no `.env`

## 📞 Suporte

Se tiver problemas, verifique:
1. Logs do servidor: `npm run dev`
2. Logs do PostgreSQL na AWS
3. Security Groups e regras de firewall
4. Credenciais no arquivo `.env`

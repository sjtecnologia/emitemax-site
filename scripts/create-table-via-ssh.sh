#!/bin/bash

# Script para executar no servidor AWS via SSH
# Uso: ssh -i /Users/renato/Downloads/nfe-new-api-key.pem ec2-user@SEU-IP-AWS < scripts/create-table-via-ssh.sh

echo "🔌 Conectando ao PostgreSQL via localhost..."

# Criar arquivo SQL temporário
cat > /tmp/create_contract_table.sql << 'EOF'
-- Tabela para armazenar os aceites de contrato
CREATE TABLE IF NOT EXISTS contract_acceptances (
    id SERIAL PRIMARY KEY,
    acceptance_id VARCHAR(100) UNIQUE NOT NULL,
    
    -- Dados do cliente
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_cpf_cnpj VARCHAR(20) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_street VARCHAR(255),
    customer_number VARCHAR(20),
    customer_complement VARCHAR(100),
    customer_neighborhood VARCHAR(100),
    customer_city VARCHAR(100),
    customer_state VARCHAR(2),
    customer_cep VARCHAR(10),
    
    -- Dados do plano
    plan_id VARCHAR(100) NOT NULL,
    plan_name VARCHAR(255) NOT NULL,
    plan_price DECIMAL(10, 2) NOT NULL,
    plan_period VARCHAR(50) NOT NULL,
    plan_mercadopago_id VARCHAR(100),
    
    -- Dados do aceite
    acceptance_date TIMESTAMP NOT NULL,
    ip_address VARCHAR(50),
    user_agent TEXT,
    contract_version VARCHAR(20) DEFAULT '1.0',
    
    -- Metadados
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    source VARCHAR(50) DEFAULT 'emitemax-website'
);

-- Criar índices
CREATE INDEX IF NOT EXISTS idx_customer_email ON contract_acceptances(customer_email);
CREATE INDEX IF NOT EXISTS idx_customer_cpf_cnpj ON contract_acceptances(customer_cpf_cnpj);
CREATE INDEX IF NOT EXISTS idx_acceptance_date ON contract_acceptances(acceptance_date);
CREATE INDEX IF NOT EXISTS idx_plan_mercadopago_id ON contract_acceptances(plan_mercadopago_id);

-- Verificar se foi criada
SELECT 'Tabela criada com sucesso!' as status;
SELECT COUNT(*) as total_colunas FROM information_schema.columns WHERE table_name = 'contract_acceptances';
EOF

echo "📝 Arquivo SQL criado em /tmp/create_contract_table.sql"
echo ""

# Executar SQL
echo "🚀 Executando SQL no PostgreSQL..."
PGPASSWORD='gMGM!#)NW$nH1w(wrVIdcmn5' psql \
  -h nfe-database.cenw06664z53.us-east-1.rds.amazonaws.com \
  -U postgres \
  -d sjtnfe \
  -f /tmp/create_contract_table.sql

echo ""
echo "✅ Concluído!"

-- ============================================
-- SCRIPT DE CRIAÇÃO - contract_acceptances
-- Execute este SQL diretamente no PostgreSQL
-- ============================================

-- 1. Criar tabela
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

-- 2. Criar índices
CREATE INDEX IF NOT EXISTS idx_customer_email ON contract_acceptances(customer_email);
CREATE INDEX IF NOT EXISTS idx_customer_cpf_cnpj ON contract_acceptances(customer_cpf_cnpj);
CREATE INDEX IF NOT EXISTS idx_acceptance_date ON contract_acceptances(acceptance_date);
CREATE INDEX IF NOT EXISTS idx_plan_mercadopago_id ON contract_acceptances(plan_mercadopago_id);

-- 3. Verificar criação
SELECT 
    'Tabela criada com sucesso!' as status,
    COUNT(*) as total_colunas 
FROM information_schema.columns 
WHERE table_name = 'contract_acceptances';

-- 4. Mostrar estrutura
SELECT 
    column_name,
    data_type,
    character_maximum_length,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'contract_acceptances'
ORDER BY ordinal_position;

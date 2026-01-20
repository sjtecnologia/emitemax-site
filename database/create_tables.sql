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
    source VARCHAR(50) DEFAULT 'emitemax-website',
    
    -- Índices para busca rápida
    INDEX idx_customer_email (customer_email),
    INDEX idx_customer_cpf_cnpj (customer_cpf_cnpj),
    INDEX idx_acceptance_date (acceptance_date),
    INDEX idx_plan_mercadopago_id (plan_mercadopago_id)
);

-- Comentários na tabela
COMMENT ON TABLE contract_acceptances IS 'Armazena os aceites de contrato dos clientes';
COMMENT ON COLUMN contract_acceptances.acceptance_id IS 'ID único do aceite (formato: CONTRACT_timestamp)';
COMMENT ON COLUMN contract_acceptances.customer_cpf_cnpj IS 'CPF ou CNPJ do cliente (apenas números)';
COMMENT ON COLUMN contract_acceptances.ip_address IS 'Endereço IP do cliente no momento do aceite';
COMMENT ON COLUMN contract_acceptances.contract_version IS 'Versão do contrato aceito';

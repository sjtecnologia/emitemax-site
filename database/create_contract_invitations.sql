-- ============================================
-- contract_invitations
-- Convites de aceite de contrato para clientes
-- negociados fora do site (venda presencial).
-- ============================================

CREATE TABLE IF NOT EXISTS contract_invitations (
    id SERIAL PRIMARY KEY,
    token VARCHAR(64) UNIQUE NOT NULL,

    -- Dados pre-preenchidos pelo vendedor
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_cpf_cnpj VARCHAR(20),
    customer_phone VARCHAR(20),
    company_name VARCHAR(255),

    -- Plano negociado
    plan_id VARCHAR(100) NOT NULL,
    plan_name VARCHAR(255) NOT NULL,
    plan_price DECIMAL(10, 2) NOT NULL,
    plan_period VARCHAR(50) NOT NULL DEFAULT 'mês',
    plan_mercadopago_id VARCHAR(100),
    is_custom_price BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT,

    -- Controle do convite
    status VARCHAR(20) NOT NULL DEFAULT 'pendente',
    expires_at TIMESTAMP NOT NULL,
    accepted_at TIMESTAMP,
    acceptance_id VARCHAR(100),
    cliente_id INTEGER,
    email_sent_at TIMESTAMP,

    created_by VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_contract_invitations_status
        CHECK (status IN ('pendente', 'aceito', 'expirado', 'cancelado'))
);

CREATE INDEX IF NOT EXISTS idx_contract_invitations_token
    ON contract_invitations(token);
CREATE INDEX IF NOT EXISTS idx_contract_invitations_status
    ON contract_invitations(status);
CREATE INDEX IF NOT EXISTS idx_contract_invitations_email
    ON contract_invitations(customer_email);

-- Vincula o aceite ao convite que o originou.
ALTER TABLE contract_acceptances
    ADD COLUMN IF NOT EXISTS invitation_token VARCHAR(64);

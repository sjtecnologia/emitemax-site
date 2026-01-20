# Guia de Resolução - Erro de Autenticação PostgreSQL

## ❌ Problema Atual

```
password authentication failed for user "postgres"
```

## 🔧 Soluções Possíveis

### Opção 1: Verificar Credenciais no AWS Console

1. Acesse o **AWS Console** → **RDS**
2. Encontre seu banco `nfe-database`
3. Verifique:
   - **Master username** (pode não ser "postgres")
   - **Endpoint** (confirme se é `nfe-database.cenw06664z53.us-east-1.rds.amazonaws.com`)
   - **Database name** (confirme se é "sjtnfe")

4. Se necessário, **resete a senha do master user**:
   - Vá em `Modify` no RDS
   - Role até "Settings"
   - Defina uma nova senha
   - Aplique as mudanças

5. Atualize o `.env.local` com as credenciais corretas

---

### Opção 2: Conectar via Aplicação na AWS

Se a aplicação `api.emitemax.com.br` já está rodando e consegue acessar o banco, você pode:

#### 2.1. SSH no servidor e criar a tabela manualmente

```bash
# 1. Conectar via SSH
ssh -i /Users/renato/Downloads/nfe-new-api-key.pem ec2-user@IP-DO-SERVIDOR

# 2. Conectar ao PostgreSQL (de dentro do servidor)
PGPASSWORD='gMGM!#)NW$nH1w(wrVIdcmn5' psql \
  -h nfe-database.cenw06664z53.us-east-1.rds.amazonaws.com \
  -U postgres \
  -d sjtnfe

# 3. Dentro do psql, copie e cole o SQL:
```

```sql
CREATE TABLE IF NOT EXISTS contract_acceptances (
    id SERIAL PRIMARY KEY,
    acceptance_id VARCHAR(100) UNIQUE NOT NULL,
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
    plan_id VARCHAR(100) NOT NULL,
    plan_name VARCHAR(255) NOT NULL,
    plan_price DECIMAL(10, 2) NOT NULL,
    plan_period VARCHAR(50) NOT NULL,
    plan_mercadopago_id VARCHAR(100),
    acceptance_date TIMESTAMP NOT NULL,
    ip_address VARCHAR(50),
    user_agent TEXT,
    contract_version VARCHAR(20) DEFAULT '1.0',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    source VARCHAR(50) DEFAULT 'emitemax-website'
);

CREATE INDEX idx_customer_email ON contract_acceptances(customer_email);
CREATE INDEX idx_customer_cpf_cnpj ON contract_acceptances(customer_cpf_cnpj);
CREATE INDEX idx_acceptance_date ON contract_acceptances(acceptance_date);
CREATE INDEX idx_plan_mercadopago_id ON contract_acceptances(plan_mercadopago_id);

\dt contract_acceptances
\d contract_acceptances
```

#### 2.2. Ou use o script automatizado via SSH

```bash
# Do seu Mac, execute:
chmod +x scripts/create-table-via-ssh.sh
ssh -i /Users/renato/Downloads/nfe-new-api-key.pem ec2-user@IP-DO-SERVIDOR < scripts/create-table-via-ssh.sh
```

---

### Opção 3: Verificar Security Group

O Security Group do RDS precisa permitir conexões da sua máquina:

1. AWS Console → RDS → `nfe-database`
2. Clique na aba **Connectivity & security**
3. Clique no **Security group**
4. Verifique se há uma regra **Inbound** permitindo:
   - Type: `PostgreSQL`
   - Port: `5432`
   - Source: Seu IP ou `0.0.0.0/0` (para teste)

---

### Opção 4: Usar Credenciais da Aplicação

Se a aplicação `api.emitemax.com.br` já acessa o banco, ela deve ter as credenciais corretas. Você pode:

1. SSH no servidor onde roda a API
2. Procurar o arquivo `.env` da aplicação
3. Copiar as credenciais corretas
4. Atualizar seu `.env.local`

Exemplo de onde procurar:
```bash
ssh -i /Users/renato/Downloads/nfe-new-api-key.pem ec2-user@IP-DO-SERVIDOR
cat /caminho/da/aplicacao/.env | grep DB_
```

---

### Opção 5: Criar Novo Usuário

Se tudo falhar, você pode criar um novo usuário no PostgreSQL:

```bash
# 1. Conecte com um usuário que funcione (master user)
psql -h nfe-database.cenw06664z53.us-east-1.rds.amazonaws.com -U USUARIO_MASTER -d sjtnfe

# 2. Dentro do psql:
CREATE USER emitemax_app WITH PASSWORD 'nova_senha_segura';
GRANT ALL PRIVILEGES ON DATABASE sjtnfe TO emitemax_app;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO emitemax_app;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO emitemax_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO emitemax_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO emitemax_app;

# 3. Atualize o .env.local:
DB_USER=emitemax_app
DB_PASSWORD=nova_senha_segura
```

---

## 🎯 Próximo Passo Recomendado

**A solução mais rápida é a Opção 2.1**: SSH no servidor e criar a tabela manualmente.

Depois que a tabela estiver criada, o site funcionará perfeitamente, mesmo que você não consiga conectar do seu Mac diretamente.

---

## ✅ Como Testar se Funcionou

Após criar a tabela, teste fazendo uma assinatura no site:

1. Acesse `http://localhost:3000/precos` (ou URL de produção)
2. Clique em "Assinar Agora"
3. Preencha todos os dados
4. Aceite o contrato
5. Clique em "Ir para Pagamento"

Verifique os logs:
- No terminal do `npm run dev` você verá: "ACEITE REGISTRADO NO BANCO"
- No banco, execute: `SELECT * FROM contract_acceptances ORDER BY id DESC LIMIT 1;`

---

## 📞 Precisa de Ajuda?

Se nenhuma opção funcionar, me envie:
1. O **master username** do RDS (veja no AWS Console)
2. A saída do comando: `ssh -i sua-chave.pem ec2-user@IP "cat /caminho/api/.env | grep DB_"`
3. Qualquer erro que aparecer

---

## 💡 Dica Final

Se o site `api.emitemax.com.br` já funciona e acessa o banco, você pode simplesmente executar o SQL de criação da tabela através dele, e pronto! O site do marketing funcionará perfeitamente sem precisar se conectar diretamente do seu Mac.

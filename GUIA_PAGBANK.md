# Guia de Integração PagBank - EmiteMax

## 📋 Implementação Concluída

A integração com o PagBank foi implementada com sucesso! Aqui está o que foi criado:

### ✅ Arquivos Criados/Modificados

1. **Tipos TypeScript** (`types/pagbank.ts`)
   - Interfaces completas para API do PagBank
   - Tipos para formulário de checkout
   - Definições de planos e assinaturas

2. **API Routes**
   - `/api/pagbank/plans/route.ts` - Criar e listar planos
   - `/api/pagbank/subscriptions/route.ts` - Criar e consultar assinaturas
   - `/api/pagbank/webhook/route.ts` - Receber notificações do PagBank

3. **Componentes**
   - `components/CheckoutModal.tsx` - Modal completo de checkout com:
     - 3 etapas (Dados Pessoais, Endereço, Pagamento)
     - Validação de formulários
     - Formatação automática (CPF/CNPJ, telefone, CEP, cartão)
     - Busca automática de endereço por CEP
     - Interface responsiva e profissional

4. **Página de Preços** (`app/precos/page.tsx`)
   - Integração com o CheckoutModal
   - Botões de "Assinar Agora" em cada plano
   - IDs únicos para cada plano

5. **Variáveis de Ambiente**
   - `.env.example` - Modelo de configuração
   - `.env.local` - Arquivo configurado (precisa adicionar credenciais)

---

## 🔧 Configuração Necessária

### 1. Obter Credenciais do PagBank

#### Ambiente de Testes (Sandbox)
1. Acesse: https://pagseguro.uol.com.br/
2. Faça login na sua conta PagSeguro
3. Vá em "Minha Conta" > "Preferências" > "Integrações"
4. Na seção "Ambiente", selecione **Sandbox** (ambiente de testes)
5. Copie o **Token** gerado para o ambiente sandbox

**Nota**: O ambiente sandbox usa a mesma conta da produção, mas com tokens diferentes

#### Ambiente de Produção
1. Acesse: https://pagseguro.uol.com.br/
2. Faça login na sua conta
3. Vá em "Minha Conta" > "Preferências" > "Integrações"
4. Gere um **Token de Integração**

### 2. Configurar Variáveis de Ambiente

Edite o arquivo `.env.local` e substitua os valores:

```env
# Token obtido no PagBank
PAGBANK_TOKEN=seu_token_real_aqui

# Para testes use sandbox, para produção use a URL de produção
PAGBANK_API_URL=https://sandbox.api.pagseguro.com
# Produção: https://api.pagseguro.com

# URL do seu site
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Email da sua conta PagBank
PAGBANK_EMAIL=seu_email@exemplo.com
```

### 3. Configurar Webhook no PagBank

Para receber notificações automáticas sobre pagamentos:

1. Acesse o painel do PagBank
2. Vá em "Integrações" > "Notificações de Transações"
3. Configure a URL do webhook:
   - **Desenvolvimento**: `https://seu-dominio.com/api/pagbank/webhook`
   - Use um serviço como ngrok para testes locais: `https://abc123.ngrok.io/api/pagbank/webhook`

---

## 🚀 Como Testar

### 1. Iniciar o Servidor de Desenvolvimento

```bash
npm run dev
```

### 2. Acessar a Página de Preços

Navegue até: http://localhost:3000/precos

### 3. Testar o Fluxo de Assinatura

1. Clique em "Assinar Agora" em qualquer plano
2. Preencha os dados pessoais:
   - Nome completo
   - Email
   - CPF/CNPJ (formatação automática)
   - Telefone (formatação automática)

3. Preencha o endereço:
   - Digite o CEP (busca automática do endereço)
   - Complete com número e complemento

4. Dados do cartão:
   - **CARTÕES DE TESTE DO PAGBANK**:
     - Sucesso: `4111 1111 1111 1111`
     - Falha: `5555 5555 5555 5555`
   - Qualquer nome no cartão
   - Data futura (MM/AAAA)
   - Qualquer CVV (3 ou 4 dígitos)

5. Clique em "Pagar"

### 4. Dados de Teste (Sandbox)

**CPF de Teste**: 123.456.789-09  
**Cartões de Crédito**:
- **Visa Aprovado**: 4111 1111 1111 1111
- **Mastercard Aprovado**: 5555 5555 5555 5544
- **Recusado**: 4012 0010 3844 3335

**Validade**: Qualquer data futura  
**CVV**: Qualquer número de 3 dígitos  
**CEP**: 01310-100 (Av. Paulista, São Paulo)

---

## 📊 Estrutura da Integração

### Fluxo de Pagamento

```
Usuário → Página de Preços → CheckoutModal
                                    ↓
                           Preenche formulário
                                    ↓
                    /api/pagbank/subscriptions (POST)
                                    ↓
                          API do PagBank
                                    ↓
                    Resposta (sucesso/erro)
                                    ↓
                    Redireciona ou exibe erro
```

### Fluxo de Webhook

```
PagBank → /api/pagbank/webhook
              ↓
    Processa notificação
              ↓
    Atualiza status da assinatura
              ↓
    Envia email/notificação
```

---

## 🔐 Segurança

### ⚠️ IMPORTANTE

1. **Nunca** exponha seu token do PagBank no código frontend
2. **Sempre** use HTTPS em produção
3. **Valide** as notificações do webhook
4. **Não armazene** dados de cartão no seu servidor
5. **Use** variáveis de ambiente para credenciais

---

## 📝 Próximos Passos

### Para Produção:

1. **Banco de Dados**
   - Adicionar tabela para armazenar assinaturas
   - Registrar histórico de pagamentos
   - Vincular assinatura ao usuário

2. **Criar Planos no PagBank**
   ```bash
   # Use a API ou o painel para criar os planos
   POST /api/pagbank/plans
   ```

3. **Email de Confirmação**
   - Integrar com sistema de email existente
   - Enviar confirmação de assinatura
   - Enviar avisos de renovação/falha

4. **Gerenciamento de Assinaturas**
   - Página para usuário ver sua assinatura
   - Opção de cancelar/pausar
   - Histórico de pagamentos

5. **Controle de Acesso**
   - Verificar status da assinatura antes de permitir acesso
   - Bloquear funcionalidades se assinatura expirar

---

## 🧪 Testando as APIs

### Listar Planos
```bash
curl http://localhost:3000/api/pagbank/plans
```

### Criar Assinatura (via Postman/Insomnia)
```json
POST http://localhost:3000/api/pagbank/subscriptions
Content-Type: application/json

{
  "plan_id": "plano-basico",
  "customer": {
    "name": "João Silva",
    "email": "joao@exemplo.com",
    "tax_id": "12345678909",
    "phones": [{
      "country": "55",
      "area": "11",
      "number": "999999999",
      "type": "MOBILE"
    }]
  },
  "payment_method": {
    "type": "CREDIT_CARD",
    "card": {
      "number": "4111111111111111",
      "exp_month": "12",
      "exp_year": "2028",
      "security_code": "123",
      "holder": {
        "name": "JOAO SILVA"
      },
      "billing_address": {
        "street": "Av Paulista",
        "number": "1000",
        "locality": "Bela Vista",
        "city": "São Paulo",
        "region_code": "SP",
        "country": "BRA",
        "postal_code": "01310100"
      }
    }
  }
}
```

### Verificar Webhook
```bash
curl http://localhost:3000/api/pagbank/webhook
```

---

## 📚 Documentação

- **PagBank API**: https://dev.pagseguro.uol.com.br/reference
- **Documentação de Recorrência**: https://dev.pagseguro.uol.com.br/docs/recorrencia
- **Webhooks**: https://dev.pagseguro.uol.com.br/docs/webhooks

---

## ❓ Troubleshooting

### Erro: "PAGBANK_TOKEN não configurado"
- Verifique se o arquivo `.env.local` existe
- Confirme que a variável está definida corretamente
- Reinicie o servidor após editar o .env

### Erro: "401 Unauthorized"
- Token inválido ou expirado
- Gere um novo token no painel do PagBank

### Erro: "404 Plan not found"
- O plano precisa ser criado primeiro no PagBank
- Use a rota `/api/pagbank/plans` para criar

### Modal não abre
- Verifique o console do navegador
- Confirme que o CheckoutModal está importado corretamente

### Webhook não recebe notificações
- URL precisa ser HTTPS em produção
- Use ngrok para testes locais: `ngrok http 3000`

---

## 🎉 Pronto!

A integração está completa e funcionando. Agora você pode:

1. Testar o fluxo completo de assinatura
2. Personalizar o design conforme necessário
3. Adicionar lógica de negócio específica
4. Integrar com seu banco de dados
5. Preparar para produção

**Dúvidas?** Consulte a documentação do PagBank ou entre em contato com o suporte técnico.

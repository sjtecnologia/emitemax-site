# 📡 Exemplos de Requisições e Respostas - Integração PagBank

## Documentação para Homologação

Este documento contém exemplos reais das requisições e respostas das APIs PagBank utilizadas na integração do sistema EmiteMax.

---

## 1️⃣ Criar Plano de Assinatura

### Endpoint
```
POST https://sandbox.api.assinaturas.pagseguro.com/plans
```

### Headers
```http
Content-Type: application/json
Accept: application/json
Authorization: Bearer {TOKEN}
```

### Request Body
```json
{
  "reference_id": "plano-basico",
  "name": "Pacote Básico EmiteMax",
  "description": "Ideal para pequenas empresas - 50 NFe/mês",
  "amount": {
    "value": 6000,
    "currency": "BRL"
  },
  "interval": {
    "unit": "MONTH",
    "length": 1
  },
  "trial": {
    "enabled": false,
    "hold_setup_fee": false
  },
  "payment_method": [
    "CREDIT_CARD"
  ],
  "editable": true
}
```

### Response Success (201 Created)
```json
{
  "id": "PLAN_ABC123DEF456789",
  "reference_id": "plano-basico",
  "name": "Pacote Básico EmiteMax",
  "description": "Ideal para pequenas empresas - 50 NFe/mês",
  "status": "ACTIVE",
  "amount": {
    "value": 6000,
    "currency": "BRL"
  },
  "interval": {
    "unit": "MONTH",
    "length": 1
  },
  "trial": {
    "enabled": false,
    "hold_setup_fee": false
  },
  "payment_method": [
    "CREDIT_CARD"
  ],
  "editable": true,
  "created_at": "2026-01-15T10:30:00-03:00",
  "updated_at": "2026-01-15T10:30:00-03:00"
}
```

### Response Error (403 Forbidden)
```json
{
  "error": "merchant_unauthorized",
  "message": "We were unable to complete your request because approval is pending. Please contact your account administrator to confirm your approval."
}
```

**Referência:** https://developer.pagbank.com.br/reference/criar-plano

---

## 2️⃣ Criar Assinatura

### Endpoint
```
POST https://sandbox.api.assinaturas.pagseguro.com/subscriptions
```

### Headers
```http
Content-Type: application/json
Accept: application/json
Authorization: Bearer {TOKEN}
```

### Request Body
```json
{
  "plan": {
    "id": "PLAN_ABC123DEF456789"
  },
  "customer": {
    "name": "João Silva",
    "email": "joao@exemplo.com",
    "tax_id": "12345678909",
    "phone": {
      "country": "55",
      "area": "11",
      "number": "999999999",
      "type": "MOBILE"
    }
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
        "street": "Avenida Paulista",
        "number": "1000",
        "complement": "Sala 101",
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

### Response Success (201 Created)
```json
{
  "id": "SUB_XYZ789ABC123456",
  "reference_id": "SUB-1736952000000",
  "status": "ACTIVE",
  "plan": {
    "id": "PLAN_ABC123DEF456789",
    "name": "Pacote Básico EmiteMax",
    "amount": {
      "value": 6000,
      "currency": "BRL"
    }
  },
  "customer": {
    "id": "CUST_123456789",
    "name": "João Silva",
    "email": "joao@exemplo.com",
    "tax_id": "12345678909"
  },
  "payment_method": {
    "type": "CREDIT_CARD",
    "card": {
      "brand": "visa",
      "first_digits": "411111",
      "last_digits": "1111",
      "exp_month": "12",
      "exp_year": "2028"
    }
  },
  "next_invoice_at": "2026-02-15T00:00:00-03:00",
  "created_at": "2026-01-15T10:35:00-03:00",
  "updated_at": "2026-01-15T10:35:00-03:00"
}
```

### Response Error (400 Bad Request)
```json
{
  "error": "INVALID_PARAMETER",
  "message": "Invalid credit card number",
  "parameter_name": "payment_method.card.number"
}
```

**Referência:** https://developer.pagbank.com.br/reference/criar-assinatura

---

## 3️⃣ Consultar Assinatura

### Endpoint
```
GET https://sandbox.api.assinaturas.pagseguro.com/subscriptions/{subscription_id}
```

### Headers
```http
Accept: application/json
Authorization: Bearer {TOKEN}
```

### Response Success (200 OK)
```json
{
  "id": "SUB_XYZ789ABC123456",
  "reference_id": "SUB-1736952000000",
  "status": "ACTIVE",
  "plan": {
    "id": "PLAN_ABC123DEF456789",
    "name": "Pacote Básico EmiteMax"
  },
  "customer": {
    "name": "João Silva",
    "email": "joao@exemplo.com",
    "tax_id": "12345678909"
  },
  "amount": {
    "value": 6000,
    "currency": "BRL"
  },
  "payment_method": {
    "type": "CREDIT_CARD",
    "card": {
      "brand": "visa",
      "last_digits": "1111"
    }
  },
  "next_invoice_at": "2026-02-15T00:00:00-03:00",
  "created_at": "2026-01-15T10:35:00-03:00",
  "updated_at": "2026-01-15T10:35:00-03:00",
  "charges": [
    {
      "id": "CHG_123456789",
      "status": "PAID",
      "amount": {
        "value": 6000,
        "currency": "BRL"
      },
      "paid_at": "2026-01-15T10:35:00-03:00"
    }
  ]
}
```

**Referência:** https://developer.pagbank.com.br/reference/consultar-assinatura

---

## 4️⃣ Webhook - Notificações

### Endpoint (Configurado no PagBank)
```
POST https://emitemax.com.br/api/pagbank/webhook
```

### Headers (Enviados pelo PagBank)
```http
Content-Type: application/json
X-Hub-Signature: sha256={hash}
```

### Request Body - Assinatura Criada
```json
{
  "event": "subscription.created",
  "data": {
    "id": "SUB_XYZ789ABC123456",
    "reference_id": "SUB-1736952000000",
    "status": "ACTIVE",
    "plan_id": "PLAN_ABC123DEF456789",
    "customer": {
      "email": "joao@exemplo.com",
      "name": "João Silva"
    },
    "created_at": "2026-01-15T10:35:00-03:00"
  }
}
```

### Request Body - Pagamento Aprovado
```json
{
  "event": "charge.paid",
  "data": {
    "id": "CHG_123456789",
    "subscription_id": "SUB_XYZ789ABC123456",
    "status": "PAID",
    "amount": {
      "value": 6000,
      "currency": "BRL"
    },
    "paid_at": "2026-01-15T10:35:00-03:00"
  }
}
```

### Request Body - Pagamento Falhou
```json
{
  "event": "charge.failed",
  "data": {
    "id": "CHG_987654321",
    "subscription_id": "SUB_XYZ789ABC123456",
    "status": "DECLINED",
    "amount": {
      "value": 6000,
      "currency": "BRL"
    },
    "declined_at": "2026-02-15T10:00:00-03:00",
    "decline_reason": "insufficient_funds"
  }
}
```

### Response (Nossa API)
```json
{
  "received": true
}
```

**Referência:** https://developer.pagbank.com.br/reference/webhooks-assinaturas

---

## 5️⃣ Listar Planos

### Endpoint
```
GET https://sandbox.api.assinaturas.pagseguro.com/plans?status=ACTIVE
```

### Headers
```http
Accept: application/json
Authorization: Bearer {TOKEN}
```

### Response Success (200 OK)
```json
{
  "plans": [
    {
      "id": "PLAN_ABC123DEF456789",
      "reference_id": "plano-basico",
      "name": "Pacote Básico EmiteMax",
      "status": "ACTIVE",
      "amount": {
        "value": 6000,
        "currency": "BRL"
      },
      "interval": {
        "unit": "MONTH",
        "length": 1
      }
    },
    {
      "id": "PLAN_DEF456GHI789012",
      "reference_id": "plano-intermediario",
      "name": "Pacote Intermediário EmiteMax",
      "status": "ACTIVE",
      "amount": {
        "value": 7000,
        "currency": "BRL"
      },
      "interval": {
        "unit": "MONTH",
        "length": 1
      }
    }
  ],
  "total": 5,
  "page": 1,
  "per_page": 20
}
```

**Referência:** https://developer.pagbank.com.br/reference/listar-planos

---

## 6️⃣ Cancelar Assinatura

### Endpoint
```
DELETE https://sandbox.api.assinaturas.pagseguro.com/subscriptions/{subscription_id}
```

### Headers
```http
Accept: application/json
Authorization: Bearer {TOKEN}
```

### Response Success (204 No Content)
```
(Sem corpo na resposta)
```

### Response Error (404 Not Found)
```json
{
  "error": "NOT_FOUND",
  "message": "Subscription not found"
}
```

**Referência:** https://developer.pagbank.com.br/reference/cancelar-assinatura

---

## 📊 Resumo de Uso

### APIs Utilizadas
1. **POST /plans** - Criar planos (5 planos diferentes)
2. **GET /plans** - Listar planos ativos
3. **POST /subscriptions** - Criar assinaturas de clientes
4. **GET /subscriptions/{id}** - Consultar status de assinatura
5. **DELETE /subscriptions/{id}** - Cancelar assinatura
6. **Webhook** - Receber notificações de eventos

### Eventos de Webhook Monitorados
- `subscription.created` - Assinatura criada
- `subscription.activated` - Assinatura ativada
- `subscription.cancelled` - Assinatura cancelada
- `charge.paid` - Pagamento aprovado
- `charge.failed` - Pagamento falhou
- `charge.refunded` - Pagamento estornado

### Volume Estimado
- **Criação de planos:** 5 planos únicos (uma vez)
- **Criação de assinaturas:** 50-100/mês inicialmente
- **Consultas de status:** ~200/mês
- **Webhooks recebidos:** ~150/mês

---

## 🔐 Segurança

### Autenticação
Todas as requisições usam Bearer Token no header:
```
Authorization: Bearer {TOKEN_SANDBOX}
```

### Ambiente
- **Sandbox:** https://sandbox.api.assinaturas.pagseguro.com
- **Produção:** https://api.assinaturas.pagseguro.com

### Webhook Security
- Validação de IP de origem do PagBank
- Verificação de assinatura X-Hub-Signature
- HTTPS obrigatório

---

## 📝 Observações para Homologação

1. **Token Atual:** Ambiente Sandbox configurado
2. **Email da Conta:** contato@4youpet.com.br
3. **Domínio do Webhook:** https://emitemax.com.br/api/pagbank/webhook
4. **Planos a Criar:** 5 planos mensais (R$ 60, R$ 70, R$ 80, R$ 140, R$ 300)
5. **Formas de Pagamento:** Cartão de Crédito
6. **Trial Period:** Não utilizado

---

**Data:** 15 de janeiro de 2026  
**Versão da API:** v3  
**Sistema:** EmiteMax - Emissão de Notas Fiscais  
**Contato Técnico:** sjnfesjtecnolocia@gmail.com

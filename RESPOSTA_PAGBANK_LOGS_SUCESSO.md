# Logs de Teste Reais - PagBank Assinaturas API (Sandbox) - SEGUNDA RODADA

**Para:** Gabriel de Souza Santos - Time de Integração PagBank  
**De:** 4YouPet Marketing Place e Tecnologia LTDA  
**Data:** 16 de Janeiro de 2026  
**Assunto:** Logs de Testes com Token Sandbox Correto - Sucesso Parcial

---

## ✅ PROBLEMA RESOLVIDO

Obrigado pela orientação, Gabriel! O problema foi identificado corretamente:
- ❌ **Token anterior:** Era de produção (iniciava com `eeefc8b5...`)
- ✅ **Token correto:** Sandbox fornecido por você (`2eca7a57-49b2-4ee3-99c2-40504e04f046bd3542ee4a70809d16152414b3c77f0af100-f180-4c02-962f-5825580f751c`)

---

## 1. INFORMAÇÕES DA CONTA

- **Email da Conta:** contato@4youpet.com.br
- **CNPJ:** 46.840.224/0001-02
- **Empresa:** 4YouPet Marketing Place e Tecnologia LTDA
- **Produto:** EmiteMax - Sistema de Emissão de NFe/NFCe
- **Token Sandbox (CORRETO):** `2eca7a57-49b2-4ee3-99c2-40504e04f046bd3542ee4a70809d16152414b3c77f0af100-f180-4c02-962f-5825580f751c`

---

## 2. AMBIENTE DE TESTE

- **URL Base:** https://sandbox.api.assinaturas.pagseguro.com
- **Data/Hora dos Testes:** 16/01/2026 às 16:18 (horário GMT)
- **Região:** GRU3-P11 (São Paulo - Cloudflare)
- **Tipo de Teste:** Integração completa com API de Assinaturas

---

## 3. TESTES REALIZADOS E RESULTADOS

### 3.1. ✅ TESTE #1 - Listar Planos (GET /plans) - SUCESSO

#### Requisição:
```http
GET https://sandbox.api.assinaturas.pagseguro.com/plans HTTP/1.1
Host: sandbox.api.assinaturas.pagseguro.com
Authorization: Bearer 2eca7a57-49b2-4ee3-99c2-40504e04f046bd3542ee4a70809d16152414b3c77f0af100-f180-4c02-962f-5825580f751c
Accept: application/json
x-api-version: 2.0
```

#### ✅ Resposta Recebida:
```json
HTTP/1.1 200 OK
Content-Type: application/json
x-amzn-requestid: c103251d-133b-4b8b-83e6-e5e691208e3f

{
  "result_set": {
    "total": 1,
    "offset": 0,
    "limit": 100
  },
  "plans": [
    {
      "id": "PLAN_1A8276B8-F7B0-4315-B733-892FB313FCF5",
      "reference_id": "fouryoupet",
      "status": "ACTIVE",
      "name": "assinatura_4youpet",
      "description": "assinatura plano 4uoiupet",
      "amount": {
        "value": 2000,
        "currency": "BRL"
      },
      "interval": {
        "length": 1,
        "unit": "MONTH"
      },
      "trial": {
        "days": 0,
        "enabled": false,
        "hold_setup_fee": false
      },
      "payment_method": [
        "CREDIT_CARD"
      ],
      "created_at": "2025-06-25T09:08:14.422-03:00",
      "updated_at": "2025-07-10T09:50:08.741-03:00",
      "editable": true
    }
  ]
}
```

**Timestamp:** 2026-01-16T16:18:09.412Z  
**Status:** ✅ 200 OK  
**Cloudflare Ray ID:** 9beeed463df1aee7-GRU  
**Request ID:** c103251d-133b-4b8b-83e6-e5e691208e3f

**✅ RESULTADO:** Listou 1 plano existente com sucesso!

---

### 3.2. ✅ TESTE #2 - Criar Plano (POST /plans) - SUCESSO

#### Requisição:
```http
POST https://sandbox.api.assinaturas.pagseguro.com/plans HTTP/1.1
Host: sandbox.api.assinaturas.pagseguro.com
Authorization: Bearer 2eca7a57-49b2-4ee3-99c2-40504e04f046bd3542ee4a70809d16152414b3c77f0af100-f180-4c02-962f-5825580f751c
Content-Type: application/json
Accept: application/json
x-api-version: 2.0
```

**Body:**
```json
{
  "reference_id": "EMITEMAX_BASICO_TEST_1768580291413",
  "name": "EmiteMax - Plano Básico (TESTE)",
  "description": "Plano básico para teste de integração - 50 NFe/NFCe por mês, 1 usuário, 1 empresa",
  "amount": {
    "value": 6000,
    "currency": "BRL"
  },
  "interval": {
    "unit": "MONTH",
    "length": 1
  },
  "trial": {
    "enabled": false
  },
  "payment_method": [
    "CREDIT_CARD",
    "BOLETO"
  ]
}
```

#### ✅ Resposta Recebida:
```json
HTTP/1.1 201 Created
Content-Type: application/json
x-amzn-requestid: 8efa6b68-311c-4edc-838a-56e1936d34db

{
  "id": "PLAN_C6458454-1A47-4A84-A744-7176FA3A475D",
  "reference_id": "EMITEMAX_BASICO_TEST_1768580291413",
  "status": "ACTIVE",
  "name": "EmiteMax - Plano Básico (TESTE)",
  "description": "Plano básico para teste de integração - 50 NFe/NFCe por mês, 1 usuário, 1 empresa",
  "amount": {
    "value": 6000,
    "currency": "BRL"
  },
  "interval": {
    "length": 1,
    "unit": "MONTH"
  },
  "trial": {
    "days": 0,
    "enabled": false,
    "hold_setup_fee": false
  },
  "payment_method": [
    "CREDIT_CARD",
    "BOLETO"
  ],
  "created_at": "2026-01-16T13:18:14.107-03:00",
  "updated_at": "2026-01-16T13:18:14.107-03:00",
  "editable": true,
  "links": [
    {
      "rel": "SELF",
      "href": "http://sandbox.api.assinaturas.pagseguro.com/plans/PLAN_C6458454-1A47-4A84-A744-7176FA3A475D",
      "media": "application/json",
      "type": "GET"
    }
  ]
}
```

**Timestamp:** 2026-01-16T16:18:14.092Z  
**Status:** ✅ 201 Created  
**Cloudflare Ray ID:** 9beeed66ea4faee7-GRU  
**Request ID:** 8efa6b68-311c-4edc-838a-56e1936d34db  
**Plano ID Criado:** `PLAN_C6458454-1A47-4A84-A744-7176FA3A475D`

**✅ RESULTADO:** Plano criado com sucesso via API!

---

### 3.3. ⚠️ TESTE #3 - Criar Assinatura (POST /subscriptions) - ERRO 400

Tentamos criar uma assinatura no plano recém-criado.

#### Requisição:
```http
POST https://sandbox.api.assinaturas.pagseguro.com/subscriptions HTTP/1.1
Host: sandbox.api.assinaturas.pagseguro.com
Authorization: Bearer 2eca7a57-49b2-4ee3-99c2-40504e04f046bd3542ee4a70809d16152414b3c77f0af100-f180-4c02-962f-5825580f751c
Content-Type: application/json
Accept: application/json
x-api-version: 2.0
```

**Body:**
```json
{
  "plan": {
    "id": "PLAN_C6458454-1A47-4A84-A744-7176FA3A475D"
  },
  "customer": {
    "name": "João da Silva Teste",
    "email": "joao.teste@example.com",
    "tax_id": "12345678909",
    "phones": [
      {
        "country": "55",
        "area": "11",
        "number": "987654321",
        "type": "MOBILE"
      }
    ]
  },
  "payment_method": {
    "type": "CREDIT_CARD",
    "card": {
      "number": "4111111111111111",
      "exp_month": "12",
      "exp_year": "2030",
      "holder": {
        "name": "JOAO DA SILVA"
      },
      "security_code": "123"
    }
  },
  "billing_info": {
    "address": {
      "street": "Rua Teste",
      "number": "123",
      "complement": "Apto 45",
      "locality": "Centro",
      "city": "São Paulo",
      "region_code": "SP",
      "country": "BRA",
      "postal_code": "01310100"
    }
  }
}
```

#### ⚠️ Resposta Recebida:
```json
HTTP/1.1 400 Bad Request
Content-Type: application/json
x-amzn-requestid: a2d824a0-2fb5-4070-b614-0e40d2a89aad

{
  "error_messages": [
    {
      "error": "invalid_payload_format",
      "description": "Invalid JSON format."
    }
  ]
}
```

**Timestamp:** 2026-01-16T16:18:18.809Z  
**Status:** ⚠️ 400 Bad Request  
**Cloudflare Ray ID:** 9beeed841c62aee7-GRU  
**Request ID:** a2d824a0-2fb5-4070-b614-0e40d2a89aad

**⚠️ ERRO:** `invalid_payload_format - Invalid JSON format`

---

## 4. RESUMO DOS TESTES

| # | Endpoint | Método | Status | Resultado | Request ID |
|---|----------|--------|--------|-----------|------------|
| 1 | `/plans` | GET | ✅ 200 OK | Sucesso - Listou 1 plano | c103251d-133b-4b8b-83e6-e5e691208e3f |
| 2 | `/plans` | POST | ✅ 201 Created | Sucesso - Plano criado | 8efa6b68-311c-4edc-838a-56e1936d34db |
| 3 | `/subscriptions` | POST | ⚠️ 400 Bad Request | Erro - JSON inválido | a2d824a0-2fb5-4070-b614-0e40d2a89aad |

---

## 5. ANÁLISE TÉCNICA

### 5.1. ✅ Testes 1 e 2 - FUNCIONARAM PERFEITAMENTE

**Listar Planos:**
- ✅ Autenticação validada corretamente
- ✅ Retornou plano existente (criado em junho/2025)
- ✅ Response completa com todos os campos

**Criar Plano:**
- ✅ Plano criado com sucesso via API
- ✅ ID gerado: `PLAN_C6458454-1A47-4A84-A744-7176FA3A475D`
- ✅ Status: ACTIVE
- ✅ Todos os campos retornados corretamente
- ✅ Links HATEOAS incluídos na resposta

### 5.2. ⚠️ Teste 3 - Erro no Formato do JSON

**Problema identificado:**
O endpoint retornou `invalid_payload_format - Invalid JSON format`, porém:
- ✅ O JSON enviado é válido (validado localmente)
- ✅ Headers estão corretos (Content-Type: application/json)
- ✅ Estrutura segue a documentação oficial

**Possíveis causas:**
1. Campo obrigatório faltando que não está na documentação
2. Formato de algum campo específico não aceito
3. Diferença entre documentação e implementação
4. Validação adicional no endpoint de subscriptions

**Próximo passo sugerido:**
Precisamos de orientação do PagBank sobre qual campo específico está causando o erro ou se há alguma validação adicional não documentada.

---

## 6. PLANO CRIADO COM SUCESSO VIA API

Conseguimos criar o seguinte plano via API:

| Campo | Valor |
|-------|-------|
| **ID** | PLAN_C6458454-1A47-4A84-A744-7176FA3A475D |
| **Reference ID** | EMITEMAX_BASICO_TEST_1768580291413 |
| **Nome** | EmiteMax - Plano Básico (TESTE) |
| **Descrição** | Plano básico para teste de integração - 50 NFe/NFCe por mês, 1 usuário, 1 empresa |
| **Valor** | R$ 60,00 (6000 centavos) |
| **Intervalo** | 1 mês |
| **Status** | ACTIVE ✅ |
| **Criado em** | 2026-01-16T13:18:14.107-03:00 |
| **Payment Methods** | CREDIT_CARD, BOLETO |

---

## 7. DÚVIDAS SOBRE CRIAÇÃO DE ASSINATURA

### Payload enviado (que retornou erro):

```json
{
  "plan": {
    "id": "PLAN_C6458454-1A47-4A84-A744-7176FA3A475D"
  },
  "customer": {
    "name": "João da Silva Teste",
    "email": "joao.teste@example.com",
    "tax_id": "12345678909",
    "phones": [
      {
        "country": "55",
        "area": "11",
        "number": "987654321",
        "type": "MOBILE"
      }
    ]
  },
  "payment_method": {
    "type": "CREDIT_CARD",
    "card": {
      "number": "4111111111111111",
      "exp_month": "12",
      "exp_year": "2030",
      "holder": {
        "name": "JOAO DA SILVA"
      },
      "security_code": "123"
    }
  },
  "billing_info": {
    "address": {
      "street": "Rua Teste",
      "number": "123",
      "complement": "Apto 45",
      "locality": "Centro",
      "city": "São Paulo",
      "region_code": "SP",
      "country": "BRA",
      "postal_code": "01310100"
    }
  }
}
```

### Perguntas:

1. **Há algum campo obrigatório que está faltando?**
2. **O formato do `tax_id` (CPF sem pontuação) está correto?**
3. **O cartão de teste `4111111111111111` é aceito em Sandbox?**
4. **Há alguma validação adicional no endpoint de subscriptions não mencionada na documentação?**
5. **Os campos de `billing_info` estão no formato esperado?**

---

## 8. PROGRESSO ALCANÇADO

### ✅ Confirmado funcionando:
1. ✅ Autenticação com token Sandbox
2. ✅ Listagem de planos existentes (GET /plans)
3. ✅ Criação de novos planos (POST /plans)
4. ✅ Estrutura de payload para planos
5. ✅ Recebimento de response completo com links HATEOAS

### ⏳ Pendente de ajuste:
1. ⏳ Criação de assinaturas (POST /subscriptions)
   - Precisa ajustar formato do payload
   - Aguardando orientação sobre campos ou validações

---

## 9. PRÓXIMOS PASSOS

1. ✅ **Concluído:** Usar token Sandbox correto
2. ✅ **Concluído:** Testar listagem de planos
3. ✅ **Concluído:** Testar criação de planos
4. ⏳ **Aguardando orientação:** Ajustar payload de criação de assinatura
5. ⏳ **Após ajuste:** Testar criação de assinatura com sucesso
6. ⏳ **Após sucesso:** Criar os 5 planos definitivos do EmiteMax
7. ⏳ **Finalização:** Testar fluxo completo end-to-end
8. ⏳ **Produção:** Solicitar liberação do ambiente de Produção

---

## 10. LOGS ANEXOS

- 📄 `logs-teste-pagbank-1768580300810.json` - Logs completos em JSON (nova rodada)
- 📄 `LOGS_TESTE_PAGBANK_2026-01-16.md` - Logs formatados em Markdown (nova rodada)

---

## 11. SOLICITAÇÃO

**Poderiam nos ajudar com:**

1. Identificar qual campo do payload de subscription está incorreto ou faltando
2. Fornecer um exemplo completo de payload válido para POST /subscriptions
3. Confirmar se o cartão de teste `4111111111111111` é válido no Sandbox
4. Informar se há alguma pré-configuração necessária antes de criar subscriptions

---

## 12. AGRADECIMENTO

Muito obrigado pela identificação rápida do problema do token, Gabriel! 🙏

A correção do token nos permitiu avançar significativamente:
- ✅ GET /plans funcionando
- ✅ POST /plans funcionando e criando planos

Estamos muito próximos de completar a integração, falta apenas ajustar o endpoint de subscriptions.

---

## 13. CONTATOS

**Email:** contato@4youpet.com.br  
**CNPJ:** 46.840.224/0001-02  
**Razão Social:** 4YouPet Marketing Place e Tecnologia LTDA  
**Endereço:** Rua Saldanha Marinho, 3884, box 4, Vila Aurora, CEP 15014-300, São José do Rio Preto - SP

---

**Atenciosamente,**

**Equipe de Desenvolvimento EmiteMax**  
4YouPet Marketing Place e Tecnologia LTDA

---

## 📊 COMPARAÇÃO ANTES/DEPOIS

### ❌ Com Token de Produção (Teste Anterior - 15/01):
- GET /plans → 403 Forbidden (merchant_unauthorized)
- POST /plans → 403 Forbidden (merchant_unauthorized)
- POST /subscriptions → 403 Forbidden (merchant_unauthorized)

### ✅ Com Token Sandbox (Teste Atual - 16/01):
- GET /plans → ✅ 200 OK (funcionou!)
- POST /plans → ✅ 201 Created (funcionou!)
- POST /subscriptions → ⚠️ 400 Bad Request (precisa ajustar payload)

**Progresso:** De 0% para 66% de sucesso! 🎉

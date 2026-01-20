# Logs de Teste Reais - PagBank Assinaturas API (Sandbox)

**Para:** Gabriel de Souza Santos - Time de Integração PagBank  
**De:** 4YouPet Marketing Place e Tecnologia LTDA  
**Data:** 15 de Janeiro de 2026  
**Assunto:** Logs Reais de Testes em Sandbox - Solicitação de Aprovação API

---

## 1. INFORMAÇÕES DA CONTA

- **Email da Conta:** contato@4youpet.com.br
- **CNPJ:** 46.840.224/0001-02
- **Empresa:** 4YouPet Marketing Place e Tecnologia LTDA
- **Produto:** EmiteMax - Sistema de Emissão de NFe/NFCe
- **Token Sandbox:** `eeefc8b5-e621-4d7a-81f0-7c700ccda1fa04a4bb7e4d1cbcc67e0414ee19f32c9675f1-7515-492b-9309-7fac3a1740ed`

---

## 2. AMBIENTE DE TESTE

- **URL Base:** https://sandbox.api.assinaturas.pagseguro.com
- **Data/Hora dos Testes:** 15/01/2026 às 16:58 (horário GMT)
- **Região:** GRU3-P11 (São Paulo - Cloudflare)
- **Tipo de Teste:** Integração completa com API de Assinaturas

---

## 3. TESTES REALIZADOS

### 3.1. TESTE #1 - Listar Planos (GET /plans)

#### Requisição:
```http
GET https://sandbox.api.assinaturas.pagseguro.com/plans HTTP/1.1
Host: sandbox.api.assinaturas.pagseguro.com
Authorization: Bearer eeefc8b5-e621-4d7a-81f0-7c700ccda1fa04a4bb7e4d1cbcc67e0414ee19f32c9675f1-7515-492b-9309-7fac3a1740ed
Accept: application/json
x-api-version: 2.0
```

#### Resposta Recebida:
```json
HTTP/1.1 403 Forbidden
Content-Type: application/json
x-amzn-requestid: a3fa6848-ec73-4359-bb85-558037713caf
x-amzn-errortype: AccessDeniedException

{
  "error": "merchant_unauthorized",
  "message": "We were unable to complete your request because approval is pending. Please contact your account administrator to confirm your approval."
}
```

**Timestamp:** 2026-01-15T16:58:29.115Z  
**Status:** 403 Forbidden  
**Cloudflare Ray ID:** 9be6eb06cbad261c-GRU

---

### 3.2. TESTE #2 - Criar Plano (POST /plans)

#### Requisição:
```http
POST https://sandbox.api.assinaturas.pagseguro.com/plans HTTP/1.1
Host: sandbox.api.assinaturas.pagseguro.com
Authorization: Bearer eeefc8b5-e621-4d7a-81f0-7c700ccda1fa04a4bb7e4d1cbcc67e0414ee19f32c9675f1-7515-492b-9309-7fac3a1740ed
Content-Type: application/json
Accept: application/json
x-api-version: 2.0
```

**Body:**
```json
{
  "reference_id": "EMITEMAX_BASICO_TEST_1768496311117",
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

#### Resposta Recebida:
```json
HTTP/1.1 403 Forbidden
Content-Type: application/json
x-amzn-requestid: 270767c7-ad85-4d8e-8078-a2587b7f5ac0
x-amzn-errortype: AccessDeniedException

{
  "error": "merchant_unauthorized",
  "message": "We were unable to complete your request because approval is pending. Please contact your account administrator to confirm your approval."
}
```

**Timestamp:** 2026-01-15T16:58:32.027Z  
**Status:** 403 Forbidden  
**Cloudflare Ray ID:** 9be6eb1908f4261c-GRU

---

### 3.3. TESTE #3 - Criar Assinatura (POST /subscriptions)

Testamos também a criação de uma assinatura utilizando um plano criado manualmente pelo painel web (ID: 2701CF9C-2929-8EAD-D412-3FAE02D74DF6).

#### Requisição:
```http
POST https://sandbox.api.assinaturas.pagseguro.com/subscriptions HTTP/1.1
Host: sandbox.api.assinaturas.pagseguro.com
Authorization: Bearer eeefc8b5-e621-4d7a-81f0-7c700ccda1fa04a4bb7e4d1cbcc67e0414ee19f32c9675f1-7515-492b-9309-7fac3a1740ed
Content-Type: application/json
Accept: application/json
x-api-version: 2.0
```

**Body:**
```json
{
  "plan": {
    "id": "2701CF9C-2929-8EAD-D412-3FAE02D74DF6"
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

#### Resposta Recebida:
```json
HTTP/1.1 403 Forbidden
Content-Type: application/json
x-amzn-requestid: 712058d0-bf09-4e44-a35c-563fd5e6c7f0
x-amzn-errortype: AccessDeniedException

{
  "error": "merchant_unauthorized",
  "message": "We were unable to complete your request because approval is pending. Please contact your account administrator to confirm your approval."
}
```

**Timestamp:** 2026-01-15T16:58:34.913Z  
**Status:** 403 Forbidden  
**Cloudflare Ray ID:** 9be6eb2b3b83261c-GRU

---

## 4. RESUMO DOS TESTES

| # | Endpoint | Método | Status | Erro | Request ID |
|---|----------|--------|--------|------|------------|
| 1 | `/plans` | GET | 403 | merchant_unauthorized | a3fa6848-ec73-4359-bb85-558037713caf |
| 2 | `/plans` | POST | 403 | merchant_unauthorized | 270767c7-ad85-4d8e-8078-a2587b7f5ac0 |
| 3 | `/subscriptions` | POST | 403 | merchant_unauthorized | 712058d0-bf09-4e44-a35c-563fd5e6c7f0 |

---

## 5. ANÁLISE TÉCNICA

### 5.1. Conectividade
✅ **Sucesso:** Todas as requisições chegaram aos servidores do PagBank (CloudFront/AWS)  
✅ **Sucesso:** Headers enviados corretamente (Authorization, Content-Type, Accept, x-api-version)  
✅ **Sucesso:** Payloads JSON válidos e conforme documentação oficial

### 5.2. Autenticação
✅ **Token válido:** O token foi aceito pelo sistema (não retornou erro de autenticação inválida)  
❌ **Autorização pendente:** Todos os endpoints retornaram erro `merchant_unauthorized`

### 5.3. Formato das Requisições
✅ **Endpoint correto:** https://sandbox.api.assinaturas.pagseguro.com (conforme documentação)  
✅ **Estrutura dos payloads:** Conforme especificação da API v2.0  
✅ **Tipos de dados:** Todos os campos com tipos corretos (amounts em centavos, dates em ISO, etc)

---

## 6. ERRO RECORRENTE

Todos os testes retornaram consistentemente o mesmo erro:

```json
{
  "error": "merchant_unauthorized",
  "message": "We were unable to complete your request because approval is pending. Please contact your account administrator to confirm your approval."
}
```

Este erro indica que nossa conta Sandbox está aguardando aprovação administrativa para utilizar a API de Assinaturas programaticamente.

---

## 7. PLANOS CRIADOS MANUALMENTE

Conseguimos criar 5 planos através do **Painel Web do PagBank** (modo manual):

| Plano | ID | Valor | Status |
|-------|-----|-------|--------|
| Básico | 2701CF9C-2929-8EAD-D412-3FAE02D74DF6 | R$ 60,00 | Ativo |
| Intermediário | 38E1360E-2A2A-1D15-544E-CFAB77910EA9 | R$ 70,00 | Ativo |
| Profissional | 3E34142D-BBBB-942C-C4D5-2FABB1C500D7 | R$ 80,00 | Ativo |
| Empresarial | E35722C9-6464-4CCF-F405-5FA5D26D8CE0 | R$ 140,00 | Ativo |
| Ilimitado | 9442B3C2-EBEB-E8A0-0477-FF906F5B2042 | R$ 300,00 | Ativo |

**Nota:** Estes planos foram criados com sucesso via painel web, mas não conseguimos criar assinaturas neles via API devido ao erro `merchant_unauthorized`.

---

## 8. DOCUMENTAÇÃO DE INTEGRAÇÃO PREPARADA

Preparamos documentação completa da integração planejada:

### 8.1. Arquivos Criados
- ✅ `EXEMPLOS_REQUISICOES_PAGBANK.md` - 6 endpoints documentados com exemplos completos
- ✅ `GUIA_SOLICITACAO_APROVACAO.md` - Passo a passo para solicitar aprovação
- ✅ `scripts/criar-planos-api-assinaturas.js` - Script para criar 5 planos via API
- ✅ `scripts/atualizar-ids-planos.js` - Script para atualizar IDs no código
- ✅ `app/api/pagbank/create-subscription/route.ts` - Endpoint Next.js para criar assinaturas
- ✅ `components/CheckoutModal.tsx` - Modal de checkout 3 passos com formulários

### 8.2. Endpoints que Implementaremos
1. **POST /plans** - Criar planos de assinatura (5 planos)
2. **GET /plans** - Listar planos criados
3. **POST /subscriptions** - Criar novas assinaturas
4. **GET /subscriptions/{id}** - Consultar status de assinatura
5. **DELETE /subscriptions/{id}** - Cancelar assinatura
6. **Webhook** - Receber eventos (subscription.created, charge.paid, charge.failed)

---

## 9. CASOS DE USO

### 9.1. Fluxo de Assinatura Planejado

1. **Usuário acessa:** www.emitemax.com.br/precos
2. **Usuário clica em:** "Assinar Plano Básico" (ou outro)
3. **Modal abre com 3 etapas:**
   - Etapa 1: Dados pessoais (nome, email, CPF, telefone)
   - Etapa 2: Endereço (via ViaCEP automático)
   - Etapa 3: Pagamento (dados do cartão de crédito)
4. **Sistema envia para API:** POST /subscriptions com todos os dados
5. **PagBank processa:** Cria assinatura e realiza primeira cobrança
6. **Webhook notifica:** Sistema recebe evento de confirmação
7. **Usuário é redirecionado:** Página de sucesso com dados da assinatura

### 9.2. Gestão de Assinaturas

- Consultar status via GET /subscriptions/{id}
- Cancelar quando solicitado via DELETE /subscriptions/{id}
- Receber notificações de renovação/falha via Webhook
- Gerar relatórios de assinaturas ativas/canceladas

---

## 10. PRÓXIMOS PASSOS

1. ✅ **Realizado:** Testes em Sandbox com logs completos (este documento)
2. ✅ **Realizado:** Criação de planos manuais pelo painel web
3. ✅ **Realizado:** Preparação de toda documentação técnica
4. ⏳ **Aguardando:** Aprovação da conta Sandbox para uso programático da API
5. ⏳ **Após aprovação:** Executar script `criar-planos-api-assinaturas.js`
6. ⏳ **Após aprovação:** Testar criação de assinaturas end-to-end
7. ⏳ **Após aprovação:** Configurar webhook para eventos
8. ⏳ **Após testes:** Solicitar liberação do ambiente de Produção

---

## 11. SOLICITAÇÃO

Solicitamos a **aprovação da nossa conta Sandbox** (contato@4youpet.com.br) para utilização programática da API de Assinaturas, conforme evidenciado pelos logs de teste acima.

**Justificativa:**
- Sistema de emissão de NFe/NFCe (EmiteMax) com 5 planos de assinatura mensal
- Integração completa preparada e documentada
- Testes realizados conforme boas práticas
- Empresa regularizada (CNPJ 46.840.224/0001-02)

---

## 12. ANEXOS

- 📄 `logs-teste-pagbank-1768496314913.json` - Logs completos em JSON
- 📄 `LOGS_TESTE_PAGBANK_2026-01-15.md` - Logs formatados em Markdown
- 📄 `EXEMPLOS_REQUISICOES_PAGBANK.md` - Documentação completa da API
- 📄 `GUIA_SOLICITACAO_APROVACAO.md` - Guia de aprovação

---

## 13. CONTATOS

**Email:** contato@4youpet.com.br  
**Telefone:** [Adicionar telefone]  
**Site:** www.emitemax.com.br  
**CNPJ:** 46.840.224/0001-02  
**Razão Social:** 4YouPet Marketing Place e Tecnologia LTDA  
**Endereço:** Rua Saldanha Marinho, 3884, box 4, Vila Aurora, CEP 15014-300, São José do Rio Preto - SP

---

**Atenciosamente,**

**Equipe de Desenvolvimento EmiteMax**  
4YouPet Marketing Place e Tecnologia LTDA

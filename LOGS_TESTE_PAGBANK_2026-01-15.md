# LOGS DE TESTE - PAGBANK ASSINATURAS API (SANDBOX)

**Data/Hora:** 15/01/2026, 13:58:34
**Ambiente:** SANDBOX
**URL Base:** https://sandbox.api.assinaturas.pagseguro.com
**Token:** eeefc8b5-e621-4d7a-81f0-7c700ccda1fa04a4bb7e4d1cbcc67e0414ee19f32c9675f1-7515-492b-9309-7fac3a1740ed
**Email:** contato@4youpet.com.br

---

## 1. REQUISIÇÃO - Listar Planos

**Timestamp:** 2026-01-15T16:58:28.013Z

```json
{
  "method": "GET",
  "url": "https://sandbox.api.assinaturas.pagseguro.com/plans",
  "headers": {
    "Authorization": "Bearer [TOKEN_OCULTO]",
    "Accept": "application/json",
    "x-api-version": "2.0"
  }
}
```

---

## 2. RESPOSTA - Erro HTTP

**Timestamp:** 2026-01-15T16:58:29.115Z

```json
{
  "status": 403,
  "statusText": "Forbidden",
  "headers": {
    "date": "Thu, 15 Jan 2026 16:58:29 GMT",
    "content-type": "application/json",
    "transfer-encoding": "chunked",
    "connection": "keep-alive",
    "authorization": "Basic",
    "x-amzn-requestid": "a3fa6848-ec73-4359-bb85-558037713caf",
    "x-amzn-errortype": "AccessDeniedException",
    "x-amz-apigw-id": "XPFsPFopoAMEbHw=",
    "x-cache": "Error from cloudfront",
    "via": "1.1 8d80a41f2cdeec61324040e7f3bf69da.cloudfront.net (CloudFront)",
    "x-amz-cf-pop": "GRU3-P11",
    "x-amz-cf-id": "yV5sygV20HvHDFkeftkum9AXHZGF7dUmZ_sp5_LopqzxLc2f9IlRwg==",
    "cf-cache-status": "DYNAMIC",
    "set-cookie": "__cf_bm=gGdbU57G90myqjzMCAV_3FARpWCzVWcZ3gTEmxr.yFE-1768496309-1.0.1.1-UsFsu96h0wLIAJwGN24bsRtM9gJ0pGSOenahu5OJl0ERfUNbq1peHGqu56XDE.UweMHgXOunm7wUVCJAjarQW.fnYyZLV22fJtuARKwlFmY; path=/; expires=Thu, 15-Jan-26 17:28:29 GMT; domain=.pagseguro.com; HttpOnly; Secure; SameSite=None",
    "strict-transport-security": "max-age=15552000; includeSubDomains",
    "x-content-type-options": "nosniff",
    "server": "cloudflare",
    "cf-ray": "9be6eb06cbad261c-GRU"
  },
  "body": {
    "error": "merchant_unauthorized",
    "message": "We were unable to complete your request because approval is pending. Please contact your account administrator to confirm your approval."
  }
}
```

---

## 3. REQUISIÇÃO - Criar Plano

**Timestamp:** 2026-01-15T16:58:31.117Z

```json
{
  "method": "POST",
  "url": "https://sandbox.api.assinaturas.pagseguro.com/plans",
  "headers": {
    "Authorization": "Bearer [TOKEN_OCULTO]",
    "Content-Type": "application/json",
    "Accept": "application/json",
    "x-api-version": "2.0"
  },
  "body": {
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
}
```

---

## 4. RESPOSTA - Erro HTTP

**Timestamp:** 2026-01-15T16:58:32.027Z

```json
{
  "status": 403,
  "statusText": "Forbidden",
  "headers": {
    "date": "Thu, 15 Jan 2026 16:58:32 GMT",
    "content-type": "application/json",
    "transfer-encoding": "chunked",
    "connection": "keep-alive",
    "authorization": "Basic",
    "x-amzn-requestid": "270767c7-ad85-4d8e-8078-a2587b7f5ac0",
    "x-amzn-errortype": "AccessDeniedException",
    "x-amz-apigw-id": "XPFssGIqIAMEhOw=",
    "x-cache": "Error from cloudfront",
    "via": "1.1 004c00b7e31a61f437215afe4ad0ba44.cloudfront.net (CloudFront)",
    "x-amz-cf-pop": "GRU3-P11",
    "x-amz-cf-id": "xpnyIMl-HoUlWVNg50liThE3ChncdkxyDwGaJ79tzQD8cC-w2tkt0Q==",
    "cf-cache-status": "DYNAMIC",
    "set-cookie": "__cf_bm=dx0S.z9dPq_Lcvvl22noOd7am5r01Uo61_deiG5WAZc-1768496312-1.0.1.1-_kbgNNjO.sOawqMUexTbSlOiOEEThOa5BPBZtAGN2YTjwWzKVuxdipcAFQ7Vb6PFFc.2cZhx8fg35Yt8XFYPw2xvh4jcYuzzP5.aRCiNz_4; path=/; expires=Thu, 15-Jan-26 17:28:32 GMT; domain=.pagseguro.com; HttpOnly; Secure; SameSite=None",
    "strict-transport-security": "max-age=15552000; includeSubDomains",
    "x-content-type-options": "nosniff",
    "server": "cloudflare",
    "cf-ray": "9be6eb1908f4261c-GRU"
  },
  "body": {
    "error": "merchant_unauthorized",
    "message": "We were unable to complete your request because approval is pending. Please contact your account administrator to confirm your approval."
  }
}
```

---

## 5. REQUISIÇÃO - Criar Assinatura

**Timestamp:** 2026-01-15T16:58:34.028Z

```json
{
  "method": "POST",
  "url": "https://sandbox.api.assinaturas.pagseguro.com/subscriptions",
  "headers": {
    "Authorization": "Bearer [TOKEN_OCULTO]",
    "Content-Type": "application/json",
    "Accept": "application/json",
    "x-api-version": "2.0"
  },
  "body": {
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
}
```

---

## 6. RESPOSTA - Erro HTTP

**Timestamp:** 2026-01-15T16:58:34.913Z

```json
{
  "status": 403,
  "statusText": "Forbidden",
  "headers": {
    "date": "Thu, 15 Jan 2026 16:58:34 GMT",
    "content-type": "application/json",
    "transfer-encoding": "chunked",
    "connection": "keep-alive",
    "authorization": "Basic",
    "x-amzn-requestid": "712058d0-bf09-4e44-a35c-563fd5e6c7f0",
    "x-amzn-errortype": "AccessDeniedException",
    "x-amz-apigw-id": "XPFtKGhtoAMEX9A=",
    "x-cache": "Error from cloudfront",
    "via": "1.1 8d81fc3283649b9dcdaeaf7dd95223a0.cloudfront.net (CloudFront)",
    "x-amz-cf-pop": "GRU3-P11",
    "x-amz-cf-id": "_sfFAoAriCDgGmBdMTZOrylD2qkl0OlupqLPjeTdC1zviTSp_BoxXw==",
    "cf-cache-status": "DYNAMIC",
    "set-cookie": "__cf_bm=PL8qF8irjocMlNWmo3El4YUMh47wDETyBnSxPVmxjqY-1768496314-1.0.1.1-f7kK0JHO9dUbzizAK1wTzNCboDJbn6fI5PK39kXTSh.X6I_bLKWiNfnMxFfFYE24ToTvw7AkgTFMo.KBhkSIPRMoLmgNc2.YhlgQTo4c0es; path=/; expires=Thu, 15-Jan-26 17:28:34 GMT; domain=.pagseguro.com; HttpOnly; Secure; SameSite=None",
    "strict-transport-security": "max-age=15552000; includeSubDomains",
    "x-content-type-options": "nosniff",
    "server": "cloudflare",
    "cf-ray": "9be6eb2b3b83261c-GRU"
  },
  "body": {
    "error": "merchant_unauthorized",
    "message": "We were unable to complete your request because approval is pending. Please contact your account administrator to confirm your approval."
  }
}
```

---


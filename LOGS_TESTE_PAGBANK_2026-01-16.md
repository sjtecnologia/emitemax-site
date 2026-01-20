# LOGS DE TESTE - PAGBANK ASSINATURAS API (SANDBOX)

**Data/Hora:** 16/01/2026, 13:18:20
**Ambiente:** SANDBOX
**URL Base:** https://sandbox.api.assinaturas.pagseguro.com
**Token:** 2eca7a57-49b2-4ee3-99c2-40504e04f046bd3542ee4a70809d16152414b3c77f0af100-f180-4c02-962f-5825580f751c
**Email:** contato@4youpet.com.br

---

## 1. REQUISIÇÃO - Listar Planos

**Timestamp:** 2026-01-16T16:18:06.000Z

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

## 2. RESPOSTA - Sucesso

**Timestamp:** 2026-01-16T16:18:09.412Z

```json
{
  "status": 200,
  "statusText": "OK",
  "headers": {
    "date": "Fri, 16 Jan 2026 16:18:09 GMT",
    "content-type": "application/json",
    "transfer-encoding": "chunked",
    "connection": "keep-alive",
    "x-amzn-remapped-date": "Fri, 16 Jan 2026 16:18:09 GMT",
    "x-amzn-requestid": "c103251d-133b-4b8b-83e6-e5e691208e3f",
    "x-envoy-upstream-service-time": "29",
    "x-amzn-remapped-connection": "keep-alive",
    "x-amz-apigw-id": "XSSt4FvGoAMEdOw=",
    "x-amzn-remapped-server": "envoy",
    "x-cache": "Miss from cloudfront",
    "via": "1.1 c17426ac8a4235b82fcf6668e63b76a6.cloudfront.net (CloudFront)",
    "x-amz-cf-pop": "GRU3-P11",
    "x-amz-cf-id": "XapTb4abCAboNy5P428AQx_cVXwYZ7HZR9ltNVU5jEYJaDqq43daoQ==",
    "cf-cache-status": "DYNAMIC",
    "set-cookie": "__cf_bm=4bARfjs5qkm7fHaJOnPIR_7TB73.ezUC64sTUaHtJts-1768580289-1.0.1.1-hitJZTirpCY1YjFH45XIKYTaYZ7_grZrWUmVUobyFadbHQvrNwN6l4838PvYro32sOGyXFvVYlK24KBIyodZulF9J98Tsuri1UO8VCb.VFg; path=/; expires=Fri, 16-Jan-26 16:48:09 GMT; domain=.pagseguro.com; HttpOnly; Secure; SameSite=None",
    "strict-transport-security": "max-age=15552000; includeSubDomains",
    "x-content-type-options": "nosniff",
    "server": "cloudflare",
    "cf-ray": "9beeed463df1aee7-GRU"
  },
  "body": {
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
        "editable": true,
        "links": [
          {
            "rel": "SELF",
            "href": "http://sandbox.api.assinaturas.pagseguro.com/plans/PLAN_1A8276B8-F7B0-4315-B733-892FB313FCF5",
            "media": "application/json",
            "type": "GET"
          },
          {
            "rel": "SELF",
            "href": "http://sandbox.api.assinaturas.pagseguro.com/plans",
            "media": "application/json",
            "type": "GET"
          },
          {
            "rel": "SELF",
            "href": "http://sandbox.api.assinaturas.pagseguro.com/plans/PLAN_1A8276B8-F7B0-4315-B733-892FB313FCF5/activate",
            "media": "application/json",
            "type": "PUT"
          },
          {
            "rel": "SELF",
            "href": "http://sandbox.api.assinaturas.pagseguro.com/plans/PLAN_1A8276B8-F7B0-4315-B733-892FB313FCF5/inactivate",
            "media": "application/json",
            "type": "PUT"
          },
          {
            "rel": "SELF",
            "href": "http://sandbox.api.assinaturas.pagseguro.com/plans/PLAN_1A8276B8-F7B0-4315-B733-892FB313FCF5",
            "media": "application/json",
            "type": "PUT"
          }
        ]
      }
    ]
  }
}
```

---

## 3. REQUISIÇÃO - Criar Plano

**Timestamp:** 2026-01-16T16:18:11.413Z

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
}
```

---

## 4. RESPOSTA - Sucesso

**Timestamp:** 2026-01-16T16:18:14.092Z

```json
{
  "status": 201,
  "statusText": "Created",
  "headers": {
    "date": "Fri, 16 Jan 2026 16:18:14 GMT",
    "content-type": "application/json",
    "content-length": "1324",
    "connection": "keep-alive",
    "cf-ray": "9beeed66ea4faee7-GRU",
    "x-amzn-remapped-date": "Fri, 16 Jan 2026 16:18:14 GMT",
    "x-amzn-requestid": "8efa6b68-311c-4edc-838a-56e1936d34db",
    "x-envoy-upstream-service-time": "160",
    "x-amzn-remapped-connection": "keep-alive",
    "x-amz-apigw-id": "XSSupGtYIAMEtwA=",
    "x-amzn-remapped-server": "envoy",
    "x-cache": "Miss from cloudfront",
    "via": "1.1 f21de330bb04ed0fac81168ed00c520a.cloudfront.net (CloudFront)",
    "x-amz-cf-pop": "GRU3-P11",
    "x-amz-cf-id": "x8jnqX2rd2VyJwpN1y3nq4cVf64l_nm13vbfImg6GjSgEi9JfKonDA==",
    "cf-cache-status": "DYNAMIC",
    "set-cookie": "__cf_bm=R3AVvT_fcHBGBrd.ig_fGUwycyDT.TVT6yqOBJCNWSI-1768580294-1.0.1.1-uSG4iqr4PQEMnuZaLo8hm4DifpVZW.e.c5DDe3YRPMe8E3Vpdslw1X009SFIbEiqqeBZ0cnHh1fYR3m2cS2_wKJ9sf3mwbHAJaIpFgUjXOI; path=/; expires=Fri, 16-Jan-26 16:48:14 GMT; domain=.pagseguro.com; HttpOnly; Secure; SameSite=None",
    "strict-transport-security": "max-age=15552000; includeSubDomains",
    "x-content-type-options": "nosniff",
    "server": "cloudflare"
  },
  "body": {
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
      },
      {
        "rel": "SELF",
        "href": "http://sandbox.api.assinaturas.pagseguro.com/plans",
        "media": "application/json",
        "type": "GET"
      },
      {
        "rel": "SELF",
        "href": "http://sandbox.api.assinaturas.pagseguro.com/plans/PLAN_C6458454-1A47-4A84-A744-7176FA3A475D/activate",
        "media": "application/json",
        "type": "PUT"
      },
      {
        "rel": "SELF",
        "href": "http://sandbox.api.assinaturas.pagseguro.com/plans/PLAN_C6458454-1A47-4A84-A744-7176FA3A475D/inactivate",
        "media": "application/json",
        "type": "PUT"
      },
      {
        "rel": "SELF",
        "href": "http://sandbox.api.assinaturas.pagseguro.com/plans/PLAN_C6458454-1A47-4A84-A744-7176FA3A475D",
        "media": "application/json",
        "type": "PUT"
      }
    ]
  }
}
```

---

## 5. REQUISIÇÃO - Criar Assinatura

**Timestamp:** 2026-01-16T16:18:16.094Z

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
}
```

---

## 6. RESPOSTA - Erro HTTP

**Timestamp:** 2026-01-16T16:18:18.809Z

```json
{
  "status": 400,
  "statusText": "Bad Request",
  "headers": {
    "date": "Fri, 16 Jan 2026 16:18:19 GMT",
    "content-type": "application/json",
    "content-length": "92",
    "connection": "keep-alive",
    "cf-ray": "9beeed841c62aee7-GRU",
    "x-amzn-remapped-date": "Fri, 16 Jan 2026 16:18:18 GMT",
    "x-amzn-requestid": "a2d824a0-2fb5-4070-b614-0e40d2a89aad",
    "x-envoy-upstream-service-time": "7",
    "x-amzn-remapped-connection": "keep-alive",
    "x-amz-apigw-id": "XSSvZGlqoAMEP7Q=",
    "x-amzn-remapped-server": "envoy",
    "x-cache": "Error from cloudfront",
    "via": "1.1 8d80a41f2cdeec61324040e7f3bf69da.cloudfront.net (CloudFront)",
    "x-amz-cf-pop": "GRU3-P11",
    "x-amz-cf-id": "JyqeL_7cGNU03QPwXef-P-zshxBKh17DoE4Z4OcMXHB62S-V0pTtWg==",
    "cf-cache-status": "DYNAMIC",
    "set-cookie": "__cf_bm=PQ_VVZ4fetNLR2ThUgUeVmrr_Pl16kMGLMi1NkVfFvc-1768580299-1.0.1.1-HvLBAnkK.VVFzw4dEYVyuTV7vlZEJU.TWfD4wkQujFYbBvxu_JU.x6SIMxehy3gd.0NUyz.cQYhyP9xDSB.8TRK8d0wBwesnxqntaPBakDM; path=/; expires=Fri, 16-Jan-26 16:48:19 GMT; domain=.pagseguro.com; HttpOnly; Secure; SameSite=None",
    "strict-transport-security": "max-age=15552000; includeSubDomains",
    "x-content-type-options": "nosniff",
    "server": "cloudflare"
  },
  "body": {
    "error_messages": [
      {
        "error": "invalid_payload_format",
        "description": "Invalid JSON format."
      }
    ]
  }
}
```

---


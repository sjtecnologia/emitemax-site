# Guia de Integração - Mercado Pago

Este projeto foi migrado de PagBank para Mercado Pago conforme solicitado. Abaixo estão os passos para configurar e colocar em produção.

## 1. Configuração do Ambiente

Adicione a seguinte variável ao seu arquivo `.env.local` (ou `.env`):

```bash
MERCADOPAGO_ACCESS_TOKEN=seu_access_token_de_producao_ou_teste
```

> Você pode obter seu Access Token no [Painel de Desenvolvedor do Mercado Pago](https://www.mercadopago.com.br/developers/panel).

## 2. Criar Planos de Assinatura

Para que a integração funcione, você precisa criar os planos correspondentes no painel do Mercado Pago ou via API e obter os `preapproval_plan_id`.

Você pode criar via API usando o endpoint `/preapproval_plan` ou pelo painel do Mercado Pago se disponível.

### Exemplo de criação via API (cURL):

```bash
curl -X POST \
    'https://api.mercadopago.com/preapproval_plan' \
    -H 'Authorization: Bearer SEU_ACCESS_TOKEN' \
    -H 'Content-Type: application/json' \
    -d '{
  "reason": "Plano Básico - EmiteMax",
  "auto_recurring": {
    "frequency": 1,
    "frequency_type": "months",
    "transaction_amount": 60,
    "currency_id": "BRL"
  },
  "back_url": "https://emitemax.com.br/sucesso"
}'
```

O retorno conterá um `id` (ex: `2c9380847f...`). Este é o ID que você deve colocar no código.

## 3. Atualizar IDs no Código

Edite o arquivo `app/precos/page.tsx` e atualize os campos `mercadopagoId` com os IDs gerados:

```typescript
{
  id: 'plano-basico',
  mercadopagoId: 'COLE_AQUI_O_ID_DO_MERCADO_PAGO', // <--- Atualizar aqui
  nome: 'Pacote Básico',
  // ...
}
```

## 4. Fluxo de Pagamento

1. O usuário clica em "Assinar" na página de preços.
2. Abre-se um modal simplificado pedindo Nome, Email, CPF, Telefone e Endereço.
3. Ao clicar em "Ir para Pagamento", o sistema cria uma assinatura pendente no Mercado Pago.
4. O usuário é redirecionado para o Checkout Seguro do Mercado Pago.
5. Após o pagamento, ele retorna para a página de sucesso.

## 5. Webhooks (Opcional)

Para liberar o acesso automaticamente após o pagamento, você deverá configurar um Webhook no Painel do Mercado Pago apontando para sua rota de notificação (a ser criada, ex: `/api/mercadopago/webhook`).

---

## Arquivos Alterados

- `types/payment.ts`: Tipos atualizados para Mercado Pago.
- `components/CheckoutModal.tsx`: Modal refatorado para fluxo de redirecionamento (checkout seguro).
- `app/api/mercadopago/create-subscription/route.ts`: Nova rota de API.
- `app/precos/page.tsx`: Lista de planos atualizada para estrutura nova.

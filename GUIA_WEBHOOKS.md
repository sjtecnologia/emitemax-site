# Guia de Webhooks - Mercado Pago

A rota de Webhook foi criada em:
`POST /api/mercadopago/webhook`

## Configuração

1. Acesse o [Painel de Desenvolvedor - Notificações](https://www.mercadopago.com.br/developers/panel/notifications).
2. Configure a URL de produção: `https://seu-dominio.com.br/api/mercadopago/webhook`.
3. Selecione os eventos:
   - **Assinaturas (Subscription Preapproval)**
   - **Pagamentos (Payments)**
4. O Webhook Secret (`f607...`) já está configurado no `.env.local`.

## Funcionamento

A rota recebe as notificações do Mercado Pago e processa dois tipos principais de evento:

### 1. `subscription_preapproval`
Ocorre quando o status da assinatura muda (ex: `authorized`, `paused`, `cancelled`).
- O código consulta a API para ver o status atual (`preApproval.get()`).
- Loga a mudança de status.

### 2. `payment`
Ocorre a cada cobrança mensal (ou tentativa).
- O código consulta o pagamento (`payment.get()`).
- Se `status === 'approved'`, confirma que a mensalidade foi paga.

> **Nota:** Atualmente o código apenas loga os eventos (`console.log`). Para um sistema completo, você deve descomentar/adicionar a lógica de banco de dados no arquivo `app/api/mercadopago/webhook/route.ts` para salvar o status do usuário.

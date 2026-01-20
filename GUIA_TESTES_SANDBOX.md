# Guia de Testes Sandbox - Mercado Pago

Se você chegou na tela de pagamento mas **o botão "Pagar" não habilita**, verifique os itens abaixo. O ambiente Sandbox possui regras estritas.

## 🚨 Regra de Ouro do Sandbox

**Nunca use a mesma conta para vender e comprar.**
Se você estiver logado no navegador com a conta do Mercado Pago que criou a aplicação (Vendedor), o sistema não permitirá que você conclua o pagamento para si mesmo.

### Solução
1. Abra uma **Janela Anônima** do navegador.
2. Acesse o site e inicie o processo de assinatura novamente.
3. Quando redirecionado, preencha os dados do cartão de teste abaixo.

## 💳 Dados de Cartão para Teste

Use estes dados exatos para garantir aprovação:

| Campo | Valor |
|-------|-------|
| **Número do Cartão** | `4111 1111 1111 1111` (Visa) |
| **Nome do Titular** | `APRO` (Para ser aprovado imediatamente) |
| **Validade** | `11/2028` (Qualquer data futura) |
| **Código de Segurança (CVV)** | `123` |
| **CPF do Titular** | Gere um CPF válido online (não use o seu próprio se for o da conta MP) |
| **Email** | Use um email diferente do seu (ex: `teste_pagamento_01@gmail.com`) |

## ❌ Problemas Comuns

### 1. Botão "Assinar" desabilitado
- **Causa:** O Mercado Pago detectou erro nos dados (CPF inválido, Cartão inválido) ou detectou que você é o vendedor.
- **Solução:** Janela Anônima + Dados da tabela acima.

### 2. Erro "Não foi possível processar seu pagamento"
- **Causa:** Cartão recusado ou sistema anti-fraude do Sandbox.
- **Solução:** Tente mudar o nome no cartão para `CONT` (Pagamento pendente) ou tente outro navegador.

### 3. Pagamento fica carregando infinitamente
- **Causa:** Bloqueadores de pop-up ou extensões (AdBlock).
- **Solução:** Desative extensões na página de checkout.

## ✅ Fluxo Esperado

1. Usuário preenche dados no `PaymentModal`.
2. Redirecionado para `mercadopago.com.br/checkout/...`.
3. Preenche cartão na tela do Mercado Pago.
4. Clica em "Assinar".
5. Pagamento processado.
6. Redirecionado de volta para `emitemax.com.br/sucesso` (ou `/` se não configurado).

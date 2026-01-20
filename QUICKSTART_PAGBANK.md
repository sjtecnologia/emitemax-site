# 🚀 Quick Start - Integração PagBank

## ⚡ Configuração Rápida (5 minutos)

### 1️⃣ Obter Token do PagBank

**Ambiente de Testes (Recomendado para começar)**
```
1. Acesse: https://pagseguro.uol.com.br/
2. Faça login na sua conta
3. Menu: Minha Conta > Preferências > Integrações
4. Na seção "Ambiente", selecione "Sandbox" (ambiente de testes)
5. Copie o "Token" gerado para o ambiente sandbox

OBS: Se não tiver conta, crie em: https://pagseguro.uol.com.br/registration/registration.jhtml
```

### 2️⃣ Configurar Token

Abra o arquivo `.env.local` e substitua:

```env
PAGBANK_TOKEN=cole_seu_token_aqui
```

### 3️⃣ Criar Planos no PagBank

**Opção A - Manualmente no Painel (Recomendado):**

1. Acesse: https://pagseguro.uol.com.br/
2. Vá em: Ferramentas > Recorrência > Planos
3. Crie os planos seguindo as especificações do arquivo [SOLUCAO_CLOUDFLARE.md](./SOLUCAO_CLOUDFLARE.md)

**Opção B - Via Script (pode ter bloqueio do Cloudflare):**

```bash
node scripts/setup-pagbank-plans.js
```

Se o script apresentar erro 403, use a **Opção A**.

⚠️ **Nota**: O erro do script não afeta o funcionamento do checkout no site!

### 4️⃣ Testar

```bash
npm run dev
```

Acesse: http://localhost:3000/precos

### 5️⃣ Realizar Teste de Assinatura

Use os dados de teste:

**Dados Pessoais:**
- Nome: João Silva
- Email: joao@exemplo.com
- CPF: 123.456.789-09
- Telefone: (11) 99999-9999

**Endereço:**
- CEP: 01310-100 (vai preencher automaticamente)
- Número: 1000

**Cartão de Teste:**
- Número: `4111 1111 1111 1111` (Aprovado)
- Nome: JOAO SILVA
- Validade: 12/2028
- CVV: 123

---

## 🎯 Próximos Passos

1. ✅ Testar o fluxo completo
2. 📧 Configurar emails de confirmação
3. 💾 Integrar com banco de dados
4. 🚀 Preparar para produção (trocar para API real)

---

## 📞 Suporte

- 📚 [Guia Completo](./GUIA_PAGBANK.md)
- 🌐 [Documentação PagBank](https://dev.pagseguro.uol.com.br/)

---

## ✅ Checklist

- [ ] Token do PagBank configurado
- [ ] Planos criados no PagBank
- [ ] Teste de assinatura realizado com sucesso
- [ ] Webhook configurado (opcional para testes)

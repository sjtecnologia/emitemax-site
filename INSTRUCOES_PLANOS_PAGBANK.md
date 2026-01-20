# 📋 Instruções - Criar Planos no PagBank

## 🎯 Objetivo

Criar os 5 planos de assinatura no painel do PagBank e obter os IDs para configurar no site.

---

## 📝 Passo a Passo

### 1️⃣ Acessar o Painel do PagBank

1. Acesse: **https://pagseguro.uol.com.br/**
2. Faça **login** na sua conta
3. Vá em: **Minha Conta** > **Preferências** > **Integrações**
4. Confirme que está no ambiente **Sandbox** (para testes) ou **Produção**

### 2️⃣ Criar os Planos

1. No menu, vá em: **Ferramentas** > **Recorrência** > **Planos**
2. Clique em **"Criar Plano"** ou **"Novo Plano"**
3. Preencha os dados de cada plano conforme especificado abaixo

---

## 📋 Especificações dos Planos

### Plano 1 - Básico

```
Nome do Plano: Pacote Básico EmiteMax
Descrição: Ideal para pequenas empresas - 50 NFe/mês
Valor: R$ 60,00
Periodicidade: Mensal
Dia de cobrança: Primeiro dia do período
Trial (opcional): Não
Status: Ativo
```

### Plano 2 - Intermediário

```
Nome do Plano: Pacote Intermediário EmiteMax
Descrição: Para pequenas empresas - 100 NFe/mês
Valor: R$ 70,00
Periodicidade: Mensal
Dia de cobrança: Primeiro dia do período
Trial (opcional): Não
Status: Ativo
```

### Plano 3 - Profissional

```
Nome do Plano: Pacote Profissional EmiteMax
Descrição: Para empresas em crescimento - 250 NFe/mês
Valor: R$ 80,00
Periodicidade: Mensal
Dia de cobrança: Primeiro dia do período
Trial (opcional): Não
Status: Ativo
```

### Plano 4 - Empresarial

```
Nome do Plano: Pacote Empresarial EmiteMax
Descrição: Para médias empresas - 500 NFe/mês
Valor: R$ 140,00
Periodicidade: Mensal
Dia de cobrança: Primeiro dia do período
Trial (opcional): Não
Status: Ativo
```

### Plano 5 - Ilimitado

```
Nome do Plano: Pacote Ilimitado EmiteMax
Descrição: Solução completa - NFe Ilimitadas
Valor: R$ 300,00
Periodicidade: Mensal
Dia de cobrança: Primeiro dia do período
Trial (opcional): Não
Status: Ativo
```

---

## 3️⃣ Obter os IDs dos Planos

Após criar cada plano:

1. **Liste todos os planos** criados
2. Para cada plano, você verá um **ID único** (ex: `PLAN_ABC123DEF456`)
3. **Anote** cada ID em um arquivo de texto:

```
Plano Básico: PLAN_____________
Plano Intermediário: PLAN_____________
Plano Profissional: PLAN_____________
Plano Empresarial: PLAN_____________
Plano Ilimitado: PLAN_____________
```

### 💡 Como Encontrar o ID

O ID do plano aparece em:
- **Lista de planos**: Na coluna "ID" ou "Identificador"
- **Detalhes do plano**: Ao clicar em um plano
- **URL do checkout**: O PagBank pode fornecer um link de checkout que contém o ID

**Formato esperado:** `PLAN_` seguido de caracteres alfanuméricos

---

## 4️⃣ Atualizar o Site com os IDs

Depois de obter todos os IDs, edite o arquivo `app/precos/page.tsx`:

### Localizar as linhas:

```typescript
{
  id: 'plano-basico',
  pagbankId: 'PLAN_BASICO_EXEMPLO', // ← Substitua aqui
  pagbankUrl: 'https://pagseguro.uol.com.br/checkout/subscription/plan/PLAN_BASICO_EXEMPLO',
  ...
}
```

### Substituir pelos IDs reais:

```typescript
{
  id: 'plano-basico',
  pagbankId: 'PLAN_ABC123DEF456', // ← ID real do PagBank
  pagbankUrl: 'https://pagseguro.uol.com.br/checkout/subscription/plan/PLAN_ABC123DEF456',
  ...
}
```

**⚠️ IMPORTANTE:** 
- Substitua **AMBOS** os campos: `pagbankId` E `pagbankUrl`
- Use o **mesmo ID** em ambos os lugares
- Faça isso para **todos os 5 planos**

---

## 5️⃣ Testar

### Reiniciar o servidor:

```bash
# Pare o servidor (Ctrl+C)
npm run dev
```

### Testar os links:

1. Acesse: **http://localhost:3000/precos**
2. Clique em **"Assinar Agora"** de qualquer plano
3. Você será redirecionado para o **checkout do PagBank**
4. Verifique se:
   - ✅ O plano correto aparece
   - ✅ O valor está correto
   - ✅ A página do PagBank carrega sem erros

---

## ✅ Checklist de Verificação

- [ ] Criei os 5 planos no painel do PagBank
- [ ] Anotei todos os 5 IDs dos planos
- [ ] Atualizei `pagbankId` no código
- [ ] Atualizei `pagbankUrl` no código
- [ ] Reiniciei o servidor de desenvolvimento
- [ ] Testei o redirecionamento de todos os planos
- [ ] O checkout do PagBank abre corretamente

---

## 🆘 Problemas Comuns

### ❌ "Plano não encontrado"
- **Causa:** ID incorreto ou plano não ativo
- **Solução:** Verifique se copiou o ID correto e se o plano está ativo no painel

### ❌ "Página não encontrada" (404)
- **Causa:** URL incorreta ou ambiente errado
- **Solução:** 
  - Para **Sandbox**: Use `https://sandbox.pagseguro.uol.com.br/checkout/...`
  - Para **Produção**: Use `https://pagseguro.uol.com.br/checkout/...`

### ❌ Link não redireciona
- **Causa:** Código não atualizado ou servidor não reiniciado
- **Solução:** Pare o servidor (Ctrl+C) e rode `npm run dev` novamente

---

## 📞 Próximos Passos

Após configurar os planos:

1. ✅ **Configurar Webhooks** (opcional para testes, obrigatório para produção)
   - Configure em: Integrações > Notificações
   - URL: `https://seu-dominio.com/api/pagbank/webhook`

2. ✅ **Testar Pagamento Completo**
   - Use dados de teste do ambiente Sandbox
   - Cartão de teste: `4111 1111 1111 1111`

3. ✅ **Migrar para Produção**
   - Crie os mesmos planos no ambiente de produção
   - Atualize os IDs no código
   - Configure os webhooks com URL de produção

---

**Data:** 15 de janeiro de 2026  
**Status:** ✅ Pronto para Configuração  
**Próxima Ação:** Criar planos no painel do PagBank

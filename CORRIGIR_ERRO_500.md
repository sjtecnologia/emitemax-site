# ❌ ERRO 500 NO FORMULÁRIO - SOLUÇÃO

## O Problema
O erro `500 (Internal Server Error)` no `send-email.php` significa que o servidor não conseguiu executar o script PHP.

## Possíveis Causas

### 1. Função mail() Desabilitada
Muitos servidores compartilhados desabilitam a função `mail()` por padrão.

**SOLUÇÃO:** Entre em contato com o suporte da Hostinger e solicite:
```
"Por favor, habilitem a função mail() do PHP para meu domínio emitemax.com.br"
```

### 2. Sintaxe PHP Incompatível
O servidor pode estar usando uma versão antiga do PHP.

**TESTE:** Acesse no navegador:
```
https://emitemax.com.br/test-php.php
```

Se retornar um JSON com informações do PHP, o problema NÃO é sintaxe.
Se der erro 500, o problema É sintaxe PHP.

### 3. Permissões de Arquivo Incorretas

**SOLUÇÃO:** No gerenciador de arquivos da Hostinger:
- Clique com botão direito em `send-email.php`
- Selecione "Permissões"
- Configure para: **644** (rw-r--r--)

### 4. SMTP Não Configurado

A Hostinger pode exigir configuração SMTP específica.

**SOLUÇÃO ALTERNATIVA:** Use um serviço externo de email.

---

## 🔧 SOLUÇÕES ALTERNATIVAS

Se o erro persistir, você tem 3 opções:

### OPÇÃO 1: Usar Formspree (Mais Rápido)
Serviço gratuito que processa formulários sem backend.

1. Acesse: https://formspree.io
2. Crie conta gratuita
3. Crie novo form e pegue o endpoint
4. Atualize o formulário para usar o endpoint do Formspree

### OPÇÃO 2: Usar FormSubmit (Sem Cadastro)
Ainda mais simples que Formspree.

1. Basta mudar a URL do fetch para:
   ```
   https://formsubmit.co/contato@emitemax.com.br
   ```
2. Primeiro envio receberá email de confirmação
3. Após confirmar, todos os próximos funcionam automaticamente

### OPÇÃO 3: Usar API de Email (SendGrid/Mailgun)
Mais profissional, mas requer configuração.

---

## 🧪 DEBUGAR O ERRO

Para ver o erro exato, peça ao suporte da Hostinger para:

1. **Ver logs de erro PHP:**
   ```
   Painel Hostinger > Avançado > Logs de Erro
   ```

2. **Habilitar exibição de erros temporariamente:**
   Adicione no início do `send-email.php`:
   ```php
   ini_set('display_errors', 1);
   error_reporting(E_ALL);
   ```

---

## ✅ IMPLEMENTAÇÃO RÁPIDA - FORMSUBMIT

Se quiser resolver AGORA sem configurações:

1. **Abra** `app/contato/page.tsx`

2. **Localize a linha 27:**
   ```javascript
   const response = await fetch('/send-email.php', {
   ```

3. **Troque para:**
   ```javascript
   const response = await fetch('https://formsubmit.co/contato@emitemax.com.br', {
   ```

4. **Rebuild e faça upload:**
   ```bash
   npm run build
   cd out && zip -r ../emitemax-hostinger.zip . -x "*.DS_Store"
   ```

5. **No primeiro envio:**
   - Receberá email da FormSubmit
   - Clique no link de confirmação
   - Pronto! Todos os próximos emails funcionarão

---

## 📊 COMPARAÇÃO DE SOLUÇÕES

| Solução | Vantagens | Desvantagens |
|---------|-----------|--------------|
| **PHP mail()** | Nativo, sem dependências | Pode estar desabilitado |
| **Formspree** | Dashboard, fácil | Limite de 50 emails/mês (grátis) |
| **FormSubmit** | Ilimitado, sem cadastro | Email de confirmação inicial |
| **SendGrid** | Profissional, 100/dia grátis | Requer configuração |

---

## 🆘 AINDA COM PROBLEMA?

1. **Verifique se test-php.php funciona:**
   - https://emitemax.com.br/test-php.php
   - Deve mostrar JSON com info do PHP

2. **Teste send-email.php com curl:**
   ```bash
   curl -X POST https://emitemax.com.br/send-email.php \
     -H "Content-Type: application/json" \
     -d '{"nome":"Teste","email":"teste@teste.com","mensagem":"teste"}'
   ```
   
3. **Veja a resposta:**
   - Se retornar JSON com erro detalhado, você saberá o problema
   - Se retornar HTML de erro 500, é problema no servidor

---

## 📞 CONTATO SUPORTE HOSTINGER

**O que dizer:**
```
Olá, estou com erro 500 ao executar um script PHP de envio de email 
no meu site emitemax.com.br. 

Arquivo: public_html/send-email.php

Por favor, verifiquem:
1. Se a função mail() está habilitada
2. Logs de erro PHP para ver o problema específico
3. Se há alguma restrição de segurança bloqueando o script

Obrigado!
```

---

**Última atualização:** 01/01/2026

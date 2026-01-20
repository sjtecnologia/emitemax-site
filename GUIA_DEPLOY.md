# 🚀 Guia de Deploy - Integração PagBank

## 📋 Pré-requisitos para Deploy

- [ ] Todos os testes em ambiente de desenvolvimento concluídos
- [ ] Credenciais de produção do PagBank obtidas
- [ ] Domínio configurado com SSL (HTTPS)
- [ ] Servidor ou plataforma de hospedagem escolhida

---

## 🌐 Opções de Deploy

### 1️⃣ Vercel (Recomendado) ⭐

**Por que Vercel?**
- ✅ Deploy automático a cada push
- ✅ HTTPS gratuito
- ✅ CDN global
- ✅ Fácil configuração de variáveis de ambiente
- ✅ Zero configuração para Next.js
- ✅ Logs e analytics integrados

#### Passos para Deploy na Vercel

1. **Criar Conta**
   ```
   https://vercel.com/signup
   ```

2. **Conectar Repositório**
   - Clique em "Add New Project"
   - Selecione seu repositório GitHub
   - Autorize o acesso

3. **Configurar Variáveis de Ambiente**
   ```
   Settings → Environment Variables
   
   Adicione:
   PAGBANK_TOKEN=seu_token_de_producao
   PAGBANK_API_URL=https://api.pagseguro.com
   NEXT_PUBLIC_APP_URL=https://seu-dominio.com
   PAGBANK_EMAIL=seu_email@exemplo.com
   
   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=seu_email
   SMTP_PASSWORD=sua_senha
   SMTP_FROM_NAME=EmiteMax
   SMTP_TO_EMAIL=contato@emitemax.com.br
   ```

4. **Deploy**
   - Clique em "Deploy"
   - Aguarde ~2 minutos
   - Seu site estará no ar!

5. **Configurar Domínio Customizado**
   ```
   Settings → Domains → Add Domain
   ```

---

### 2️⃣ Netlify

#### Passos para Deploy na Netlify

1. **Criar Conta**
   ```
   https://app.netlify.com/signup
   ```

2. **Conectar Repositório**
   - "Add new site" → "Import an existing project"
   - Conecte com GitHub
   - Selecione o repositório

3. **Configurações de Build**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

4. **Variáveis de Ambiente**
   ```
   Site settings → Environment variables
   (Adicione as mesmas variáveis da Vercel)
   ```

---

### 3️⃣ VPS (DigitalOcean, AWS, etc.)

#### Configuração do Servidor

1. **Instalar Node.js**
   ```bash
   # Ubuntu/Debian
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Clonar Repositório**
   ```bash
   cd /var/www
   git clone [seu-repositorio]
   cd emitemax-site
   ```

3. **Instalar Dependências**
   ```bash
   npm install
   ```

4. **Configurar Variáveis de Ambiente**
   ```bash
   nano .env.local
   # Cole as variáveis de ambiente
   ```

5. **Build do Projeto**
   ```bash
   npm run build
   ```

6. **Configurar PM2**
   ```bash
   npm install -g pm2
   pm2 start npm --name "emitemax" -- start
   pm2 save
   pm2 startup
   ```

7. **Configurar Nginx**
   ```nginx
   server {
       listen 80;
       server_name seu-dominio.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

8. **Configurar SSL (Let's Encrypt)**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d seu-dominio.com
   ```

---

## 🔐 Configuração de Produção

### 1. Atualizar Credenciais

#### .env.local (Produção)
```env
# PagBank - PRODUÇÃO
PAGBANK_TOKEN=seu_token_de_producao_real
PAGBANK_API_URL=https://api.pagseguro.com
NEXT_PUBLIC_APP_URL=https://emitemax.com.br
PAGBANK_EMAIL=contato@emitemax.com.br

# SMTP
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=sjnfesjtecnolocia@gmail.com
SMTP_PASSWORD=nvlzpzjdvrdkfwsa
SMTP_FROM_NAME=EmiteMax
SMTP_TO_EMAIL=contato@emitemax.com.br
```

### 2. Criar Planos em Produção

**IMPORTANTE**: Os planos de sandbox NÃO funcionam em produção!

```bash
# No servidor de produção
npm run pagbank:setup
```

Ou crie manualmente no painel do PagBank:
```
https://pagseguro.uol.com.br/
→ Ferramentas → Recorrência → Criar Plano
```

### 3. Configurar Webhook

1. Acesse https://pagseguro.uol.com.br/
2. Selecione o ambiente (Sandbox/Produção)
3. Vá em: Integrações → Notificações de Transações
4. Configure a URL:
   ```
   https://seu-dominio.com/api/pagbank/webhook
   ```
5. Selecione os eventos:
   - subscription.created
   - subscription.activated
   - subscription.cancelled
   - subscription.suspended
   - charge.paid
   - charge.failed

---

## ✅ Checklist de Deploy

### Antes do Deploy

- [ ] Código testado localmente
- [ ] Todos os testes passando
- [ ] Sem erros de TypeScript
- [ ] Build local bem-sucedida (`npm run build`)
- [ ] Token de produção obtido
- [ ] Domínio registrado e configurado

### Durante o Deploy

- [ ] Variáveis de ambiente configuradas
- [ ] Build executada com sucesso
- [ ] Site acessível via HTTPS
- [ ] Sem erros no console do navegador
- [ ] Sem erros nos logs do servidor

### Após o Deploy

- [ ] Planos criados em produção
- [ ] Webhook configurado e testado
- [ ] Teste completo de assinatura
- [ ] Email de confirmação funcionando
- [ ] Página de sucesso funcionando
- [ ] Tratamento de erros funcionando
- [ ] Redirecionamentos funcionando

---

## 🧪 Teste em Produção

### 1. Teste com Valor Real Baixo

**IMPORTANTE**: Faça um teste com seu próprio cartão primeiro!

1. Acesse a página de preços
2. Escolha um plano
3. Complete o checkout com seus dados reais
4. Use um cartão válido
5. Confirme que tudo funciona

### 2. Validações

- [ ] Pagamento processado com sucesso
- [ ] Redirecionamento para página de sucesso
- [ ] Notificação recebida via webhook
- [ ] Log registrado corretamente
- [ ] Status da assinatura correto no PagBank

### 3. Teste de Erros

- [ ] Cartão recusado (use um cartão sem limite)
- [ ] Dados inválidos
- [ ] Mensagem de erro clara
- [ ] Redirecionamento correto

---

## 📊 Monitoramento

### Logs da Aplicação

**Vercel:**
```
Dashboard → Logs → Selecione função
```

**VPS:**
```bash
# PM2
pm2 logs emitemax

# Nginx
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### Logs do PagBank

```
https://pagseguro.uol.com.br/
→ Relatórios → Transações
```

### Configurar Alertas

**Vercel:**
- Integre com Slack ou Discord
- Configure alertas de erro

**Sentry (Opcional):**
```bash
npm install @sentry/nextjs
```

---

## 🔄 Atualizações Futuras

### Deploy de Updates

**Vercel/Netlify:**
```bash
git push origin main
# Deploy automático!
```

**VPS:**
```bash
cd /var/www/emitemax-site
git pull origin main
npm install
npm run build
pm2 restart emitemax
```

---

## 🐛 Troubleshooting em Produção

### Erro 500 - Internal Server Error

1. **Verifique logs**
   ```bash
   # Vercel
   vercel logs
   
   # VPS
   pm2 logs
   ```

2. **Variáveis de ambiente**
   - Confirme que todas estão configuradas
   - Verifique valores corretos

### Webhook não recebe notificações

1. **Teste manualmente**
   ```bash
   curl -X POST https://seu-dominio.com/api/pagbank/webhook \
     -H "Content-Type: application/json" \
     -d '{"event":"test","data":{}}'
   ```

2. **Verifique URL no PagBank**
   - Deve ser HTTPS
   - Deve estar acessível publicamente
   - Não pode ter autenticação

### Pagamentos não processam

1. **Verifique credenciais**
   - Token de produção correto
   - URL da API: `https://api.pagseguro.com`

2. **Planos existem?**
   ```bash
   curl https://seu-dominio.com/api/pagbank/plans
   ```

3. **Logs do PagBank**
   - Acesse o painel
   - Verifique transações

---

## 🔒 Segurança em Produção

### Checklist de Segurança

- [ ] HTTPS habilitado (SSL)
- [ ] Variáveis de ambiente protegidas
- [ ] .env.local no .gitignore
- [ ] Token nunca no código frontend
- [ ] Headers de segurança configurados
- [ ] Rate limiting configurado (opcional)
- [ ] CORS configurado corretamente

### Headers de Segurança (next.config.ts)

```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}
```

---

## 📈 Performance

### Otimizações

1. **Imagens**
   - Use Next.js Image component
   - Forneça múltiplos tamanhos

2. **Caching**
   - Configure cache headers
   - Use CDN (Vercel/Netlify já incluem)

3. **Bundle Size**
   ```bash
   npm run build
   # Analise o tamanho dos bundles
   ```

---

## 📞 Suporte

### Problemas com Deploy

**Vercel:**
- Discord: https://vercel.com/discord
- Docs: https://vercel.com/docs

**Netlify:**
- Suporte: https://www.netlify.com/support/

**PagBank:**
- Suporte Técnico: suporte@pagseguro.com.br
- Telefone: 0800 762 5246

---

## ✅ Deploy Bem-Sucedido!

Após completar todos os passos:

1. ✅ Site no ar com HTTPS
2. ✅ Variáveis configuradas
3. ✅ Planos criados
4. ✅ Webhook funcionando
5. ✅ Pagamentos processando
6. ✅ Monitoramento ativo

**Parabéns! Seu sistema de assinaturas está no ar! 🎉**

---

**Última atualização**: 14 de janeiro de 2026  
**Versão**: 1.0.0  
**Status**: ✅ Pronto para Deploy

# 🔍 Diagnóstico do Erro 404 no VPS Hostinger

## ⚠️ Problema Reportado
Site retornando erro 404 com mensagem:
```
404 Not Found
Make sure you have the correct URL and that you have configured your domain correctly.
```

---

## 🔧 Passo a Passo para Diagnosticar

### 1️⃣ Conectar no VPS
```bash
ssh seu-usuario@seu-vps.hostinger.com
```

### 2️⃣ Verificar se o PM2 está rodando
```bash
# Ver status de todos os processos
pm2 status

# Ver logs do site
pm2 logs emitemax-site --lines 50
```

**O que verificar:**
- ✅ Status deve estar `online`
- ❌ Se estiver `stopped` ou `errored`, precisa reiniciar
- ❌ Se não aparecer nenhum processo, precisa iniciar

---

### 3️⃣ Verificar se a porta 3000 está escutando
```bash
# Verificar se algo está rodando na porta 3000
sudo netstat -tlnp | grep :3000

# OU
sudo lsof -i :3000
```

**O que verificar:**
- ✅ Deve aparecer `node` escutando na porta 3000
- ❌ Se não aparecer nada, o Next.js não está rodando

---

### 4️⃣ Verificar configuração do Nginx
```bash
# Ver se o arquivo de configuração existe
ls -la /etc/nginx/sites-available/emitemax.com.br
ls -la /etc/nginx/sites-enabled/emitemax.com.br

# Ver o conteúdo da configuração
sudo cat /etc/nginx/sites-enabled/emitemax.com.br

# Testar configuração do Nginx
sudo nginx -t

# Ver status do Nginx
sudo systemctl status nginx
```

**O que verificar:**
- ✅ Arquivo deve existir em sites-available e sites-enabled
- ✅ Deve ter `proxy_pass http://localhost:3000;`
- ✅ `nginx -t` deve retornar "syntax is ok"
- ✅ Status deve estar `active (running)`

---

### 5️⃣ Verificar logs do Nginx
```bash
# Ver últimos erros
sudo tail -50 /var/log/nginx/error.log

# Ver últimos acessos
sudo tail -50 /var/log/nginx/access.log
```

**Procurar por:**
- Erros de conexão com localhost:3000
- Códigos 502, 503, 504 (problemas de proxy)
- Mensagens de timeout

---

### 6️⃣ Verificar se o build existe
```bash
# Ir para o diretório do projeto
cd ~/apps/emitemax-site

# Verificar se a pasta .next existe
ls -la .next/

# Ver o BUILD_ID
cat .next/BUILD_ID
```

**O que verificar:**
- ✅ Pasta `.next` deve existir
- ✅ Deve ter pastas `server/` e `static/`
- ❌ Se não existir, precisa fazer build

---

## 🚨 Soluções Rápidas

### Se o PM2 não estiver rodando:
```bash
cd ~/apps/emitemax-site

# Iniciar com PM2
pm2 start ecosystem.config.js

# OU iniciar diretamente
pm2 start npm --name "emitemax-site" -- start

# Salvar configuração
pm2 save

# Ver status
pm2 status
```

### Se o build não existir:
```bash
cd ~/apps/emitemax-site

# Fazer build
npm run build

# Reiniciar PM2
pm2 restart emitemax-site
```

### Se o Nginx não estiver rodando:
```bash
# Iniciar Nginx
sudo systemctl start nginx

# Habilitar para iniciar no boot
sudo systemctl enable nginx

# Verificar status
sudo systemctl status nginx
```

### Se a configuração do Nginx não existir:
```bash
# Criar arquivo de configuração
sudo nano /etc/nginx/sites-available/emitemax.com.br
```

Cole esta configuração:
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name emitemax.com.br www.emitemax.com.br;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;
        proxy_connect_timeout 75s;
    }
}
```

Então:
```bash
# Criar link simbólico
sudo ln -s /etc/nginx/sites-available/emitemax.com.br /etc/nginx/sites-enabled/

# Remover configuração padrão se existir
sudo rm -f /etc/nginx/sites-enabled/default

# Testar configuração
sudo nginx -t

# Recarregar Nginx
sudo systemctl reload nginx
```

---

## 🔄 Reinício Completo (Se nada funcionar)

```bash
# 1. Ir para o diretório
cd ~/apps/emitemax-site

# 2. Puxar últimas atualizações
git pull origin main

# 3. Instalar dependências
npm install --production

# 4. Fazer build
npm run build

# 5. Parar todos os processos PM2
pm2 delete all

# 6. Iniciar novamente
pm2 start npm --name "emitemax-site" -- start

# 7. Salvar
pm2 save

# 8. Ver logs
pm2 logs emitemax-site --lines 50

# 9. Reiniciar Nginx
sudo systemctl restart nginx

# 10. Verificar status
pm2 status
sudo systemctl status nginx
```

---

## 🌐 Verificar DNS

Verificar se o domínio está apontando para o IP correto do VPS:

```bash
# No VPS, ver o IP público
curl ifconfig.me

# No seu Mac, verificar onde o domínio está apontando
nslookup emitemax.com.br
dig emitemax.com.br
```

**O que verificar:**
- O IP retornado deve ser o mesmo IP do seu VPS
- Se for diferente, precisa atualizar o DNS no painel da Hostinger

---

## 📊 Comando de Diagnóstico Completo

Execute este comando único para ver tudo de uma vez:

```bash
echo "=== STATUS PM2 ===" && \
pm2 status && \
echo -e "\n=== PORTA 3000 ===" && \
sudo netstat -tlnp | grep :3000 && \
echo -e "\n=== STATUS NGINX ===" && \
sudo systemctl status nginx --no-pager && \
echo -e "\n=== ÚLTIMOS LOGS PM2 ===" && \
pm2 logs emitemax-site --lines 20 --nostream && \
echo -e "\n=== ÚLTIMOS ERROS NGINX ===" && \
sudo tail -20 /var/log/nginx/error.log && \
echo -e "\n=== BUILD NEXT.JS ===" && \
ls -la ~/apps/emitemax-site/.next/ | head -10
```

---

## 📝 Após Diagnosticar

Me envie a saída dos comandos acima para eu poder ajudar melhor a identificar o problema específico!

**Informações importantes:**
1. Status do PM2
2. Se a porta 3000 está escutando
3. Status do Nginx
4. Conteúdo dos logs (PM2 e Nginx)
5. Se o build existe

# Criar script de restauração rápida
cat > /root/restore-emitemax-traefik.sh << 'SCRIPT'
#!/bin/bash
echo "Restaurando configuração do EmiteMax no Traefik..."
if [ ! -f /etc/easypanel/traefik/config/emitemax.yaml ]; then
    echo "Arquivo emitemax.yaml não existe, criando..."
    cat > /etc/easypanel/traefik/config/emitemax.yaml << 'EOF'
{
  "http": {
    "routers": {
      "http-emitemax": {
        "service": "emitemax",
        "rule": "Host(`emitemax.com.br`) || Host(`www.emitemax.com.br`)",
        "priority": 5,
        "middlewares": [],
        "entryPoints": ["http"]
      },
      "https-emitemax": {
        "service": "emitemax",
        "rule": "Host(`emitemax.com.br`) || Host(`www.emitemax.com.br`)",
        "priority": 5,
        "middlewares": [],
        "tls": {
          "certResolver": "letsencrypt",
          "domains": [{
            "main": "emitemax.com.br",
            "sans": ["www.emitemax.com.br"]
          }]
        },
        "entryPoints": ["https"]
      }
    },
    "services": {
      "emitemax": {
        "loadBalancer": {
          "servers": [{
            "url": "http://31.97.14.19:3001"
          }],
          "passHostHeader": true
        }
      }
    }
  }
}
EOF
fi

# Recarregar Traefik
TRAEFIK_ID=$(docker ps | grep traefik | awk '{print $1}')
docker kill --signal=SIGHUP $TRAEFIK_ID
echo "Configuração restaurada! Site deve estar acessível em https://emitemax.com.br"
SCRIPT

# Tornar executável
chmod +x /root/restore-emitemax-traefik.sh

# Testar o script
/root/restore-emitemax-traefik.sh# 🚀 Guia de Deploy - EmiteMax Site no VPS Hostinger

## 📋 Pré-requisitos no VPS

### 1. Verificar/Instalar Node.js (versão 18 ou superior)
```bash
# Conectar no VPS via SSH
ssh seu-usuario@seu-vps.hostinger.com

# Verificar se Node.js está instalado
node --version
npm --version

# Se não estiver instalado, instalar Node.js 20 LTS:
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verificar instalação
node --version  # Deve mostrar v20.x.x
npm --version   # Deve mostrar 10.x.x
```

### 2. Instalar PM2 (gerenciador de processos)
```bash
sudo npm install -g pm2

# Verificar
pm2 --version
```

---

## 📦 Preparar Arquivos Localmente

### 1. Criar arquivo .env para produção
```bash
# No seu Mac, criar .env.production
cat > .env.production << 'EOF'
# SMTP Configuration
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=sjnfesjtecnolocia@gmail.com
SMTP_PASSWORD=nvlzpzjdvrdkfwsa
SMTP_FROM_NAME=EmiteMax
SMTP_TO_EMAIL=contato@emitemax.com.br

# Mercado Pago PRODUÇÃO
MERCADOPAGO_ACCESS_TOKEN=APP_USR-1716142088918307-011908-7095e386a45fbc0a9434e3b0ceeeb693-1882139118
NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=APP_USR-cd925bb6-1352-4b7a-bf6d-51dcdd8cd3e8
MERCADOPAGO_WEBHOOK_SECRET=f607c8c7b9b9551ad81b8c4f43a8d96e07d24ab423de14ff61aff93e21e37c67

# PostgreSQL AWS RDS
DB_HOST=nfe-database.cenw06664z53.us-east-1.rds.amazonaws.com
DB_PORT=5432
DB_NAME=sjtnfe
DB_USER=postgres
DB_PASSWORD_BASE64=Z01HTSEjKU5XJG5IMXcod3JWSWRjbW41
DB_SSL=true

# URL do site (ATUALIZAR COM SEU DOMÍNIO)
NEXT_PUBLIC_APP_URL=https://emitemax.com.br
EOF
```

### 2. Criar .gitignore se não existir
```bash
echo ".env*" >> .gitignore
echo "node_modules/" >> .gitignore
echo ".next/" >> .gitignore
```

### 3. Fazer commit e push para GitHub
```bash
git add .
git commit -m "Preparando para deploy em produção VPS"
git push origin main
```

---

## 🔄 Deploy no VPS

### 1. Conectar no VPS e criar diretório
```bash
ssh seu-usuario@seu-vps.hostinger.com

# Criar diretório para o projeto
cd ~
mkdir -p apps/emitemax-site
cd apps/emitemax-site
```

### 2. Clonar repositório
```bash
# Se ainda não tiver configurado SSH no GitHub, usar HTTPS:
git clone https://github.com/sjtecnologia/emitemax-site.git .

# OU se já tiver SSH configurado:
git clone git@github.com:sjtecnologia/emitemax-site.git .
```

### 3. Criar arquivo .env no VPS
```bash
nano .env.production

# Colar o conteúdo do .env.production que criamos acima
# Ctrl+X, Y, Enter para salvar
```

### 4. Instalar dependências
```bash
npm install --production
```

### 5. Fazer build
```bash
npm run build
```

### 6. Configurar PM2 para rodar o site
```bash
# Criar arquivo de configuração do PM2
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'emitemax-site',
    script: 'node_modules/next/dist/bin/next',
    args: 'start',
    cwd: '/home/seu-usuario/apps/emitemax-site',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    env_file: '.env.production'
  }]
}
EOF

# IMPORTANTE: Substituir 'seu-usuario' pelo seu usuário real no VPS
```

### 7. Iniciar aplicação com PM2
```bash
# Iniciar
pm2 start ecosystem.config.js

# Ver status
pm2 status

# Ver logs
pm2 logs emitemax-site

# Configurar PM2 para iniciar no boot
pm2 startup
pm2 save
```

---

## 🌐 Configurar Nginx como Proxy Reverso

### 1. Instalar Nginx (se não tiver)
```bash
sudo apt update
sudo apt install nginx -y
```

### 2. Criar configuração do site
```bash
sudo nano /etc/nginx/sites-available/emitemax.com.br
```

### 3. Adicionar configuração:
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

### 4. Ativar site e recarregar Nginx
```bash
# Criar link simbólico
sudo ln -s /etc/nginx/sites-available/emitemax.com.br /etc/nginx/sites-enabled/

# Testar configuração
sudo nginx -t

# Se OK, recarregar
sudo systemctl reload nginx
```

### 5. Configurar SSL com Let's Encrypt (HTTPS)
```bash
# Instalar Certbot
sudo apt install certbot python3-certbot-nginx -y

# Obter certificado SSL
sudo certbot --nginx -d emitemax.com.br -d www.emitemax.com.br

# Seguir instruções e fornecer email
```

---

## 🔄 Comandos Úteis de Manutenção

### Atualizar o site (após fazer mudanças)
```bash
# No VPS:
cd ~/apps/emitemax-site

# Puxar atualizações do GitHub
git pull origin main

# Reinstalar dependências (se houver mudanças no package.json)
npm install --production

# Fazer novo build
npm run build

# Reiniciar aplicação
pm2 restart emitemax-site

# Ver logs
pm2 logs emitemax-site --lines 100
```

### Monitoramento
```bash
# Ver status de todos os processos PM2
pm2 status

# Ver logs em tempo real
pm2 logs emitemax-site

# Monitorar recursos
pm2 monit

# Informações detalhadas
pm2 info emitemax-site
```

### Troubleshooting
```bash
# Se o site não carregar, verificar:

# 1. PM2 está rodando?
pm2 status

# 2. Porta 3000 está ouvindo?
sudo netstat -tlnp | grep :3000

# 3. Nginx está rodando?
sudo systemctl status nginx

# 4. Ver logs do Nginx
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log

# 5. Ver logs do Next.js
pm2 logs emitemax-site --lines 50

# 6. Reiniciar tudo
pm2 restart emitemax-site
sudo systemctl restart nginx
```

---

## ✅ Checklist Final

- [ ] Node.js instalado (v18+)
- [ ] PM2 instalado
- [ ] Repositório clonado
- [ ] .env.production configurado com dados corretos
- [ ] Dependências instaladas (`npm install --production`)
- [ ] Build feito com sucesso (`npm run build`)
- [ ] PM2 rodando o site (`pm2 status`)
- [ ] Nginx configurado como proxy reverso
- [ ] SSL configurado com Let's Encrypt
- [ ] Domínio apontando para o IP do VPS (DNS)
- [ ] Site acessível via HTTPS

---

## 🆘 Suporte

Se tiver problemas:
1. Verificar logs: `pm2 logs emitemax-site`
2. Verificar status: `pm2 status`
3. Reiniciar: `pm2 restart emitemax-site`
4. Verificar Nginx: `sudo nginx -t`
5. Ver logs Nginx: `sudo tail -f /var/log/nginx/error.log`

---

## 🔐 Segurança

### Firewall
```bash
# Permitir apenas portas necessárias
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw enable
```

### Backup Automático
```bash
# Criar script de backup
cat > ~/backup-emitemax.sh << 'EOF'
#!/bin/bash
cd ~/apps/emitemax-site
tar -czf ~/backups/emitemax-$(date +%Y%m%d-%H%M%S).tar.gz .
# Manter apenas últimos 7 backups
ls -t ~/backups/emitemax-*.tar.gz | tail -n +8 | xargs rm -f
EOF

chmod +x ~/backup-emitemax.sh

# Adicionar ao cron (todo dia às 3h da manhã)
crontab -e
# Adicionar linha:
0 3 * * * /home/seu-usuario/backup-emitemax.sh
```

---

**Pronto! Seu site Next.js estará rodando na VPS da Hostinger! 🚀**

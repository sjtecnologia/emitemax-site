# 📊 Guia de Configuração - Google Analytics 4

## 🎯 O que é o Google Analytics 4?

O Google Analytics 4 (GA4) é a versão mais recente da ferramenta de análise de tráfego do Google. Com ele você pode:

- Monitorar visitantes em tempo real
- Ver de onde vêm seus visitantes
- Acompanhar conversões e vendas
- Entender o comportamento dos usuários
- Criar relatórios personalizados

---

## 🚀 Criar Conta no Google Analytics 4

### 1️⃣ Criar Propriedade GA4

1. **Acesse**: https://analytics.google.com/

2. **Faça login** com sua conta Google (use: sjnfesjtecnolocia@gmail.com)

3. Clique em **"Começar a medir"** ou **"Criar propriedade"**

4. **Configure a propriedade**:
   - **Nome da propriedade**: `EmiteMax`
   - **Fuso horário**: `(GMT-03:00) Brasília`
   - **Moeda**: `Real brasileiro (R$)`
   - Clique em **"Avançar"**

5. **Detalhes da empresa**:
   - **Categoria**: Software e tecnologia
   - **Tamanho**: Pequena (1-10 funcionários)
   - Clique em **"Avançar"**

6. **Objetivos de negócio**:
   - ✅ Gerar leads
   - ✅ Aumentar conversões online
   - Clique em **"Criar"**

7. **Aceite os termos** de serviço

---

### 2️⃣ Configurar Fluxo de Dados (Web)

1. Escolha **"Web"** como plataforma

2. **Configure o fluxo de dados**:
   - **URL do site**: `https://emitemax.com.br`
   - **Nome do fluxo**: `EmiteMax - Website`
   - **Ativar análise aprimorada**: ✅ SIM (deixe marcado)
   - Clique em **"Criar fluxo"**

---

### 3️⃣ Obter o ID de Medição (G-XXXXXXXXXX)

Após criar o fluxo de dados:

1. Você verá uma tela com **"ID de medição do Google tag"**
2. Copie o código que começa com **`G-`** (exemplo: `G-ABC123XYZ`)
3. **Guarde este código** - você vai precisar dele!

Exemplo de ID:
```
G-1234567890
```

---

### 4️⃣ Inserir o ID no Site

**O código já está preparado no site!** Agora você só precisa substituir o ID:

1. **Abra o arquivo**: `app/layout.tsx`

2. **Localize esta linha** (está próxima ao final):
```tsx
<GoogleAnalytics ga_id="G-XXXXXXXXXX" />
```

3. **Substitua `G-XXXXXXXXXX`** pelo seu ID real do GA4:
```tsx
<GoogleAnalytics ga_id="G-1234567890" />
```

4. **Salve o arquivo**

---

### 5️⃣ Fazer Deploy da Atualização

Execute os comandos que você já conhece:

```bash
# No seu computador (Windows)
git add .
git commit -m "Adiciona ID do Google Analytics 4"
git push origin main

# No servidor VPS (Hostinger)
cd ~/apps/emitemax-site
git pull origin main
npm run build
pm2 restart emitemax
```

---

### 6️⃣ Verificar se Está Funcionando

1. **Aguarde 5-10 minutos** após o deploy

2. **Acesse**: https://analytics.google.com/

3. No menu lateral esquerdo, clique em **"Relatórios"** > **"Tempo real"**

4. **Abra seu site** em outra aba: https://emitemax.com.br

5. **Você deve ver**:
   - 1 usuário ativo
   - A página que você está visitando
   - Localização (Brasil)

✅ **Se aparecer, está funcionando!**

---

## 📊 Principais Relatórios do GA4

### 🔴 Tempo Real
- Usuários ativos agora
- Páginas sendo visitadas
- Eventos em tempo real

**Como acessar**: `Relatórios > Tempo real`

---

### 📈 Aquisição
- De onde vêm seus visitantes (Google, direto, redes sociais)
- Palavras-chave que trouxeram visitantes
- Desempenho de campanhas

**Como acessar**: `Relatórios > Aquisição > Visão geral`

---

### 👥 Engajamento
- Páginas mais visitadas
- Tempo médio no site
- Taxa de rejeição
- Eventos personalizados

**Como acessar**: `Relatórios > Engajamento > Visão geral`

---

### 💰 Conversões (Eventos Importantes)

Para rastrear assinaturas, você pode configurar eventos:

1. No GA4, vá em **"Configurar" > "Eventos"**
2. Clique em **"Criar evento"**
3. Configure eventos como:
   - `click_plano_basico`
   - `click_plano_intermediario`
   - `form_submit_cadastro`
   - `purchase_completed`

---

## 🎯 Metas Recomendadas para Monitorar

### Métricas Principais
- **Usuários**: Meta de 1.000/mês nos primeiros 3 meses
- **Sessões**: Meta de 3.000/mês
- **Taxa de conversão**: Meta de 2-5%
- **Páginas por sessão**: Meta de 3+
- **Tempo médio**: Meta de 2+ minutos

### Eventos de Conversão
- Cliques em "Ver Planos"
- Preenchimento do formulário de cadastro
- Cliques no WhatsApp
- Download de materiais

---

## 🔧 Configurações Avançadas (Opcional)

### Integração com Google Search Console

1. No GA4, vá em **"Configurações" > "Vínculos de produtos"**
2. Clique em **"Search Console"**
3. Vincule sua propriedade do Search Console
4. **Benefício**: Ver palavras-chave orgânicas no GA4

### Exclusão de Tráfego Interno

Para não contar seus próprios acessos:

1. Vá em **"Configurações" > "Fluxos de dados"**
2. Clique no seu fluxo web
3. Em **"Configurações de tag"**, clique em **"Configurar"**
4. Adicione seu IP para exclusão

---

## 📱 Google Analytics App (Mobile)

Baixe o app para monitorar em qualquer lugar:

- **Android**: https://play.google.com/store/apps/details?id=com.google.android.apps.giant
- **iOS**: https://apps.apple.com/app/google-analytics/id881599038

---

## 🆘 Problemas Comuns

### "Não estou vendo dados"
- ✅ Aguarde 24-48h para os primeiros dados
- ✅ Verifique se o ID está correto em `layout.tsx`
- ✅ Teste em modo anônimo (Ctrl+Shift+N)
- ✅ Desative bloqueadores de anúncios para testar

### "0 usuários ativos no tempo real"
- ✅ Limpe o cache do navegador
- ✅ Verifique se o build foi feito e deployado
- ✅ Teste em outro navegador/dispositivo

### "Código não aparece no source"
- ✅ Faça `npm run build` novamente
- ✅ Reinicie o PM2: `pm2 restart emitemax`
- ✅ Verifique o source da página (Ctrl+U)

---

## 📞 Links Úteis

- **Google Analytics**: https://analytics.google.com/
- **Ajuda oficial**: https://support.google.com/analytics/
- **Academy (cursos grátis)**: https://analytics.google.com/analytics/academy/
- **Status do GA4**: https://status.cloud.google.com/

---

## ✅ Checklist Rápido

- [ ] Criar conta no Google Analytics 4
- [ ] Criar propriedade "EmiteMax"
- [ ] Configurar fluxo de dados web
- [ ] Copiar o ID de medição (G-XXXXXXXXXX)
- [ ] Substituir no arquivo `app/layout.tsx`
- [ ] Fazer commit e push
- [ ] Deploy no servidor
- [ ] Verificar no "Tempo real" após 10 minutos
- [ ] Configurar eventos de conversão (opcional)
- [ ] Vincular com Search Console (opcional)

---

**Tempo estimado de configuração**: 15-20 minutos  
**Primeira visualização de dados**: 24-48 horas  
**Dados completos**: 7 dias

---

**Criado para**: EmiteMax.com.br  
**Última atualização**: 14 de fevereiro de 2026 🚀

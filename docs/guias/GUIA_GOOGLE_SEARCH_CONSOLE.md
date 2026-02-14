# 🔍 Guia de Configuração - Google Search Console

## 📋 O que é o Google Search Console?

O Google Search Console é uma ferramenta gratuita do Google que permite monitorar e manter a presença do seu site nos resultados de pesquisa. Com ele você pode:

- Ver como o Google vê seu site
- Monitorar o desempenho de pesquisa
- Identificar e corrigir problemas de indexação
- Ver quais palavras-chave trazem visitantes
- Enviar sitemaps
- Solicitar indexação de páginas novas

---

## 🚀 Passo a Passo - Configuração Completa

### 1️⃣ Criar Conta e Adicionar Propriedade

1. **Acesse**: https://search.google.com/search-console/welcome

2. **Escolha o tipo de propriedade**: 
   - Selecione **"Prefixo de URL"**
   - Digite: `https://emitemax.com.br`
   - Clique em **"Continuar"**

---

### 2️⃣ Verificar Propriedade do Site

Escolha um dos métodos de verificação:

#### **Método 1: Arquivo HTML (Recomendado)** ⭐

1. O Google fornecerá um arquivo HTML como: `google1234567890abcdef.html`
2. **Baixe o arquivo**
3. **Faça upload para o servidor**:

```bash
# No terminal da Hostinger
cd ~/apps/emitemax-site/public
nano google1234567890abcdef.html
# Cole o conteúdo do arquivo fornecido pelo Google
# Salve: Ctrl+O, Enter, Ctrl+X

# Reinicie a aplicação
pm2 restart emitemax
```

4. **Verifique o acesso**:
   - Teste em: `https://emitemax.com.br/google1234567890abcdef.html`
   - Deve aparecer o conteúdo do arquivo

5. Volte ao Search Console e clique em **"Verificar"**

---

#### **Método 2: Tag HTML**

1. O Google fornecerá uma meta tag como:
   ```html
   <meta name="google-site-verification" content="abc123..." />
   ```

2. **Adicione no arquivo** `app/layout.tsx`:

```tsx
<head>
  <meta name="google-site-verification" content="abc123..." />
</head>
```

3. Faça commit e deploy:
```bash
git add .
git commit -m "Adiciona verificação Google Search Console"
git push origin main
```

4. No servidor:
```bash
cd ~/apps/emitemax-site
git pull origin main
npm run build
pm2 restart emitemax
```

5. Volte ao Search Console e clique em **"Verificar"**

---

### 3️⃣ Enviar Sitemap

Após a verificação:

1. No menu lateral, clique em **"Sitemaps"**
2. No campo "Adicionar um novo sitemap", digite: `sitemap.xml`
3. Clique em **"Enviar"**

**URL do sitemap**: `https://emitemax.com.br/sitemap.xml`

✅ O Google começará a rastrear seu site automaticamente!

---

### 4️⃣ Configurar Propriedade com e sem WWW

Para cobrir ambas as versões do domínio:

1. Adicione outra propriedade: `https://www.emitemax.com.br`
2. Repita o processo de verificação
3. Envie o sitemap também nesta propriedade

---

## 📊 Recursos Importantes do Search Console

### **Inspeção de URL**
- Digite qualquer URL do seu site
- Veja se está indexada
- Solicite indexação imediata para páginas novas

### **Desempenho**
- Veja quantos cliques seu site recebe
- Quais palavras-chave trazem visitantes
- Taxa de cliques (CTR)
- Posição média nos resultados

### **Cobertura**
- Páginas indexadas com sucesso
- Páginas com erros
- Páginas excluídas

### **Experiência**
- Core Web Vitals (velocidade e experiência do usuário)
- Usabilidade em dispositivos móveis

---

## 🎯 Após a Configuração

### Solicitar Indexação Imediata das Páginas Principais

1. No Search Console, use a **Inspeção de URL**
2. Inspecione e solicite indexação para:
   - `https://emitemax.com.br/`
   - `https://emitemax.com.br/recursos/`
   - `https://emitemax.com.br/precos/`
   - `https://emitemax.com.br/sobre/`
   - `https://emitemax.com.br/contato/`
   - `https://emitemax.com.br/cadastro/`

Isso acelera a indexação das páginas pelo Google!

---

## ⏱️ Tempo de Indexação

- **Verificação**: Imediata
- **Primeira análise do sitemap**: 1-2 dias
- **Indexação completa**: 1-2 semanas
- **Dados de desempenho**: Aparecem após 24-48h

---

## 📈 Monitoramento Contínuo

Acesse o Search Console semanalmente para:

- ✅ Verificar se há erros de rastreamento
- ✅ Monitorar o crescimento de páginas indexadas
- ✅ Acompanhar palavras-chave que trazem tráfego
- ✅ Identificar oportunidades de melhoria

---

## 🆘 Problemas Comuns

### "Arquivo não encontrado"
- Certifique-se que o arquivo está em `/public`
- Reinicie o PM2
- Teste o acesso direto à URL

### "Sitemap não pode ser lido"
- Verifique: https://emitemax.com.br/sitemap.xml
- Deve retornar XML válido
- Se não carregar, faça rebuild: `npm run build`

### "Propriedade não verificada"
- Aguarde alguns minutos após o upload
- Limpe o cache do navegador
- Tente outro método de verificação

---

## 📞 Links Úteis

- **Search Console**: https://search.google.com/search-console/
- **Ajuda oficial**: https://support.google.com/webmasters/
- **Guia de SEO do Google**: https://developers.google.com/search/docs

---

**Última atualização**: Fevereiro 2026  
**Criado para**: EmiteMax.com.br 🚀

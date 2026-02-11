# Conversa - 11 de Fevereiro de 2026

## Alterações Realizadas

### 1. Remoção de Item dos Recursos
**Solicitação:** Remover "Tutoriais em vídeo" da seção de recursos

**Arquivo alterado:** `app/recursos/page.tsx`

**Mudança:** Removida a linha `'Tutoriais em vídeo'` da lista de detalhes do card "Suporte Especializado"

**Commit:** `Remove 'Tutoriais em vídeo' da seção de recursos` (bdb4532)

### 2. Deploy na VPS Hostinger

**Localização do projeto na VPS:** `/root/apps/emitemax-site`

**Comandos para atualizar:**
```bash
cd /root/apps/emitemax-site
git pull origin main
npm install
npm run build
pm2 restart emitemax
```

**Alternativa com script de deploy:**
```bash
cd /root/apps/emitemax-site
git pull origin main
./deploy-vps.sh
```

## Status
- ✅ Alteração no código realizada
- ✅ Commit feito no Git
- ✅ Push para GitHub concluído
- ⏳ Deploy na VPS pendente (comandos fornecidos ao usuário)

---

## 3. Organização do Projeto

**Problema:** Muitos arquivos desorganizados na raiz do projeto

**Solução:** Criada estrutura de pastas organizada:

### Estrutura Criada:
```
docs/
├── README.md (índice da documentação)
├── guias/ (todos os guias técnicos)
├── logs/ (logs de testes e respostas)
├── diagnosticos/ (diagnósticos e correções)
├── contratos/ (contratos e planos)
├── solucoes/ (soluções implementadas)
└── api/ (documentação de APIs)

archive/ (arquivos temporários, zips, scripts Python)
backups/ (backups de componentes)
memory/ (histórico de conversas e mudanças)
```

### Arquivos Movidos:
- ✅ Todos os GUIA_*.md → `docs/guias/`
- ✅ Todos os LOGS_*.md e .json → `docs/logs/`
- ✅ Todos os DIAGNOSTICO_*, CORRIGIR_*, CORRECOES_* → `docs/diagnosticos/`
- ✅ CONTRATO_*, PLANOS_* → `docs/contratos/`
- ✅ SOLUCAO_* → `docs/solucoes/`
- ✅ Docs de API PagBank → `docs/api/`
- ✅ Arquivos .zip, .py, .txt temporários → `archive/`
- ✅ Backups de componentes (.backup, .fix*, etc) → `backups/`

**Resultado:** Raiz do projeto limpa, mantendo apenas arquivos essenciais (configs, package.json, README.md)

---

## 4. Deploy e Resolução de Conflito de Portas

**Problema:** Porta 3000 ocupada por container Docker das automações

**Diagnóstico:**
- Docker estava usando a porta 3000
- PM2 ficava em loop de erro (EADDRINUSE)
- Site apresentava Bad Gateway

**Solução Implementada:**
1. Configurado Next.js para rodar na porta **3001**
2. Adicionado `PORT=3001` no `.env.local`
3. Nginx já estava configurado para proxy_pass na porta 3001
4. Reiniciado PM2 com a nova configuração

**Comandos Executados na VPS:**
```bash
cd /root/apps/emitemax-site
echo "PORT=3001" >> .env.local
pm2 delete emitemax
PORT=3001 pm2 start npm --name "emitemax" -- start
pm2 save
```

**Status Final:**
- ✅ Site no ar em https://emitemax.com.br
- ✅ Next.js rodando na porta 3001
- ✅ PM2 status: online
- ✅ Alteração "Tutoriais em vídeo" removida aplicada
- ✅ Docker continua usando porta 3000 (automações preservadas)

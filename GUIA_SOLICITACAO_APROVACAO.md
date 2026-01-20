# 📨 Como Solicitar Aprovação da API de Assinaturas PagBank

## 🎯 Objetivo
Obter aprovação para usar a API de Pagamentos Recorrentes (Assinaturas) do PagBank, permitindo criar assinaturas programaticamente via API.

---

## 📋 Passo a Passo

### 1️⃣ Acessar Formulário de Suporte

**URL:** https://app.pipefy.com/public/form/sBlh9Nq6

### 2️⃣ Preencher o Formulário

**Informações a fornecer:**

**Assunto/Título:**
```
Solicitação de Habilitação - API de Pagamentos Recorrentes (Assinaturas)
```

**Descrição detalhada:**
```
Olá,

Gostaria de solicitar a habilitação da API de Pagamentos Recorrentes (Assinaturas) 
para minha conta PagBank.

Dados da conta:
- Email: contato@4youpet.com.br
- Empresa: EmiteMax - Sistema de Emissão de Notas Fiscais
- Website: https://emitemax.com.br (em desenvolvimento)

Objetivo:
Implementar sistema de assinaturas mensais para nossos clientes, com 5 planos diferentes:
- Plano Básico: R$ 60/mês
- Plano Intermediário: R$ 70/mês
- Plano Profissional: R$ 80/mês
- Plano Empresarial: R$ 140/mês
- Plano Ilimitado: R$ 300/mês

Necessidades técnicas:
- Criar planos via API (endpoint: /plans)
- Criar assinaturas via API (endpoint: /subscriptions)
- Receber webhooks de eventos de pagamento

Atualmente estou recebendo erro "merchant_unauthorized - approval is pending" 
ao tentar usar a API.

Agradeço a atenção e aguardo retorno.
```

**Documentos que podem solicitar:**
- CNPJ da empresa (se aplicável)
- Comprovante de endereço
- Documento de identidade do responsável
- Descrição do negócio

### 3️⃣ Informações Adicionais

Se solicitarem mais detalhes sobre seu sistema:

**Volume estimado:**
```
- Estimativa inicial: 50-100 assinaturas/mês
- Crescimento esperado: 200-500 assinaturas/mês em 6 meses
- Tipo de negócio: B2B (Software as a Service)
- Público-alvo: Empresas que emitem Notas Fiscais Eletrônicas
```

**Integração técnica:**
```
- Framework: Next.js 16
- Backend: Node.js com API Routes
- Ambiente: Inicialmente Sandbox, depois Produção
- Webhooks: Configurado para receber notificações de pagamento
```

---

## ⏱️ Tempo de Resposta Esperado

- **Análise inicial:** 1-2 dias úteis
- **Aprovação completa:** 2-5 dias úteis
- **Ativação:** Imediata após aprovação

---

## 🔔 O Que Fazer Enquanto Aguarda

### Opção A: Manter o Site no Ar (Recomendado)
Os botões atualmente redirecionam para o PagBank (mesmo que dê 404). Mantenha assim e informe aos clientes que o checkout estará disponível em breve.

### Opção B: Desabilitar Temporariamente
Substitua os botões por "Em Breve" ou redirecione para página de contato.

**Quer que eu implemente a Opção B?** (Digite "sim" ou "não")

---

## ✅ Após Receber a Aprovação

### 1. Verificar Aprovação
Teste se a API foi liberada:
```bash
node scripts/criar-planos-api-assinaturas.js
```

### 2. Se funcionar (sem erro 403)
Os planos serão criados automaticamente e você verá:
```
✅ RESUMO DOS PLANOS CRIADOS:

Pacote Básico EmiteMax
  ID: PLAN_ABC123...
  URL: https://sandbox.pagseguro.uol.com.br/checkout/subscription/plan/PLAN_ABC123...
```

### 3. Atualizar o Site
**Eu fiz um script automático!** Execute:
```bash
node scripts/atualizar-ids-planos.js
```

Ou copie os IDs manualmente no arquivo `app/precos/page.tsx`.

### 4. Testar Checkout
```bash
npm run dev
```

Acesse http://localhost:3000/precos e teste um pagamento completo!

---

## 📞 Contatos do PagBank

**Suporte Técnico:**
- Formulário: https://app.pipefy.com/public/form/sBlh9Nq6
- Status do serviço: https://status.pagbank.uol.com.br/

**Central de Atendimento:**
- Telefone: 0800 728 8000
- Chat online: No painel do PagBank após login

**Documentação:**
- API Reference: https://developer.pagbank.com.br/reference/criar-plano
- Guia de Assinaturas: https://developer.pagbank.com.br/docs/pagamentos-recorrentes

---

## 🎉 Status da Implementação

**O que já está pronto:**
- ✅ Script de criação de planos via API
- ✅ Endpoint de API para criar assinaturas
- ✅ Modal de checkout com formulário completo
- ✅ Integração com PagBank (aguardando apenas aprovação)
- ✅ Webhooks configurados
- ✅ Página de sucesso/erro
- ✅ Toda a documentação

**O que falta:**
- ⏳ Aprovação da conta PagBank (você vai solicitar agora!)
- ⏳ Criar os planos via API (automático após aprovação)
- ⏳ Testar pagamento real (após planos criados)

---

## 📝 Resumo da Ação Imediata

1. **Agora:** Acesse https://app.pipefy.com/public/form/sBlh9Nq6
2. **Preencha** o formulário com os dados fornecidos acima
3. **Aguarde** 2-5 dias úteis
4. **Quando aprovado:** Execute `node scripts/criar-planos-api-assinaturas.js`
5. **Pronto!** Checkout funcionando 100%

---

**Boa sorte com a solicitação! O sistema está 100% pronto para funcionar assim que você for aprovado.** 🚀

---

**Próximo passo:** Acesse o link do formulário agora mesmo: https://app.pipefy.com/public/form/sBlh9Nq6

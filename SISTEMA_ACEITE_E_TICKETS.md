# Sistema de Aceite de Contrato e Tickets

## 📋 O que foi implementado

### 1. **Registro de Aceite de Contrato** ✅

Quando o usuário marca o checkbox de aceite e finaliza a assinatura, **AGORA É GRAVADO**:

#### Dados Gravados:
```json
{
  "id": "CONTRACT_1234567890",
  "customer": {
    "name": "Nome do Cliente",
    "email": "cliente@email.com",
    "cpfCnpj": "123.456.789-00",
    "phone": "(17) 98810-5545",
    "address": {
      "street": "Rua Exemplo",
      "number": "123",
      "complement": "Apto 45",
      "neighborhood": "Centro",
      "city": "São José do Rio Preto",
      "state": "SP",
      "cep": "15015-000"
    }
  },
  "plan": {
    "id": "plano-basico",
    "name": "Pacote Básico",
    "price": 60,
    "period": "mês",
    "mercadopagoId": "115c4045b64e4ab2babd3484200829a2"
  },
  "acceptance": {
    "date": "2026-01-19T20:30:00.000Z",
    "ipAddress": "CLIENT_IP",
    "userAgent": "Mozilla/5.0...",
    "contractVersion": "1.0"
  },
  "metadata": {
    "createdAt": "2026-01-19T20:30:00.000Z",
    "source": "emitemax-website"
  }
}
```

#### API Endpoint:
- **POST** `/api/contract-acceptance/route.ts`
- Registra o aceite ANTES de enviar para o Mercado Pago
- Retorna um `acceptanceId` que é vinculado à assinatura

#### Onde é chamado:
- `components/PaymentModal.tsx` → função `handleSubmit()`
- Linha executada ANTES de criar a assinatura no Mercado Pago

#### Console Log:
```
=== ACEITE DE CONTRATO REGISTRADO ===
{
  "id": "CONTRACT_1737320000000",
  "customer": { ... },
  "plan": { ... },
  "acceptance": { ... }
}
======================================
```

### 2. **Sistema de Tickets** 🎫

Página completa para abrir tickets de suporte.

#### Características:
- ✅ Formulário com validações
- ✅ Categorias: Suporte Técnico, Dúvida sobre Planos, Problema com Pagamento, Sugestão, Outro
- ✅ Prioridades: Baixa, Normal, Alta, Urgente
- ✅ Confirmação visual ao enviar
- ✅ Informações de tempo de resposta por plano

#### Acesso:
- **URL:** `/tickets`
- **Menu:** Header → "Suporte"

#### API Endpoint:
- **POST** `/api/tickets/create/route.ts`
- Cria um ticket com número único de 6 dígitos
- Captura IP, UserAgent, data/hora

#### Dados Gravados:
```json
{
  "id": "TICKET_1234567890",
  "ticketNumber": "123456",
  "customer": {
    "name": "Nome do Cliente",
    "email": "cliente@email.com"
  },
  "subject": "Assunto do ticket",
  "category": "suporte-tecnico",
  "priority": "normal",
  "message": "Descrição detalhada...",
  "status": "open",
  "createdAt": "2026-01-19T20:30:00.000Z",
  "updatedAt": "2026-01-19T20:30:00.000Z",
  "responses": [],
  "metadata": {
    "userAgent": "Mozilla/5.0...",
    "ipAddress": "192.168.1.1"
  }
}
```

#### Console Log:
```
=== NOVO TICKET CRIADO ===
{
  "id": "TICKET_1737320000000",
  "ticketNumber": "456789",
  "customer": { ... },
  ...
}
==========================
```

## 🔧 Próximos Passos (TODOs)

### Para o Aceite de Contrato:
1. **Salvar em Banco de Dados**
   - Supabase, Firebase, MongoDB, PostgreSQL
   - Exemplo: `await db.contractAcceptances.create(contractAcceptance)`

2. **Enviar Email de Confirmação**
   - SendGrid, Resend, Nodemailer
   - Email com PDF do contrato anexado

3. **Gerar PDF do Contrato**
   - Biblioteca: puppeteer, jsPDF
   - Salvar em Storage (S3, Cloudinary)

4. **Integrar com CRM**
   - Enviar dados para HubSpot, Salesforce, etc.

### Para o Sistema de Tickets:
1. **Salvar em Banco de Dados**
   - Criar tabela `tickets` no banco
   - Relacionar com usuários quando logados

2. **Enviar Email de Confirmação**
   - Email automático com número do ticket
   - Email para equipe de suporte

3. **Integração com Sistema Externo**
   - Zendesk, Freshdesk, Intercom
   - Ou sistema próprio de gerenciamento

4. **Painel de Administração**
   - Página para equipe visualizar e responder tickets
   - Dashboard com métricas

5. **Notificações**
   - WhatsApp API para notificar cliente
   - Slack/Discord para notificar equipe

## 📊 Fluxo Completo

### Assinatura de Plano:
1. Cliente preenche dados pessoais (Step 1)
2. Cliente preenche endereço (Step 2)
3. Cliente lê e aceita contrato (Step 3)
4. Cliente confirma e vai para pagamento (Step 4)
5. **Sistema registra aceite** → `/api/contract-acceptance`
6. **Sistema cria assinatura** → `/api/mercadopago/create-subscription`
7. Cliente é redirecionado para Mercado Pago

### Abertura de Ticket:
1. Cliente acessa `/tickets`
2. Preenche formulário com categoria e prioridade
3. Envia ticket
4. **Sistema cria ticket** → `/api/tickets/create`
5. Cliente recebe confirmação visual
6. (TODO) Cliente recebe email com número do ticket
7. (TODO) Equipe recebe notificação

## 🗂️ Arquivos Criados/Modificados

### Novos Arquivos:
- ✅ `app/api/contract-acceptance/route.ts` - API de aceite de contrato
- ✅ `app/api/tickets/create/route.ts` - API de criação de tickets
- ✅ `app/tickets/page.tsx` - Página do sistema de tickets

### Arquivos Modificados:
- ✅ `components/PaymentModal.tsx` - Adicionado registro de aceite
- ✅ `components/Header.tsx` - Adicionado link "Suporte"
- ✅ `public/resumo-contrato.md` - Atualizado contatos

## 💡 Observações Importantes

1. **Atualmente os dados são apenas logados no console**
   - Para produção, você DEVE implementar persistência em banco de dados

2. **Validação de IP do Cliente**
   - O servidor Next.js pode ter dificuldade em pegar o IP real
   - Considere usar um serviço como `ipapi.co` no frontend

3. **LGPD e Privacidade**
   - Guarde os aceites por no mínimo 5 anos (requisito legal)
   - Implemente política de exclusão de dados

4. **Backup e Auditoria**
   - Mantenha logs de todas as ações
   - Implemente backup automático dos aceites

## 🚀 Como Testar

1. Acesse `/precos` e clique em "Assinar Agora"
2. Preencha todos os passos
3. No Step 3, marque o checkbox de aceite
4. No Step 4, clique em "Ir para Pagamento"
5. Abra o console do navegador (F12)
6. Veja o log: "Aceite registrado: CONTRACT_..."

Para tickets:
1. Acesse `/tickets` ou clique em "Suporte" no menu
2. Preencha o formulário
3. Clique em "Enviar Ticket"
4. Veja a mensagem de sucesso
5. Verifique o console do servidor para ver o log do ticket

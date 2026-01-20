# EmiteMax - Sistema de Emissão de Notas Fiscais

Site institucional e sistema de assinaturas para o EmiteMax, uma plataforma completa de emissão de NFe e NFCe.

## 🚀 Status da Integração PagBank

### ✅ Implementado e Pronto
- Sistema completo de assinaturas recorrentes
- 5 planos configurados (R$ 60 a R$ 300/mês)
- API routes para criar planos e assinaturas
- Webhooks para notificações de pagamento
- Modal de checkout com 3 etapas
- Validação e formatação automática de campos
- Documentação completa (10+ arquivos)

### ⏳ Aguardando Aprovação PagBank
- **Status:** Conta precisa de aprovação para API de Assinaturas
- **Erro:** `merchant_unauthorized - approval is pending`
- **Ação:** Solicite via https://app.pipefy.com/public/form/sBlh9Nq6
- **Prazo:** 2-5 dias úteis
- **Guia:** [GUIA_SOLICITACAO_APROVACAO.md](./GUIA_SOLICITACAO_APROVACAO.md)

## 📋 Funcionalidades

- ✅ Site institucional responsivo
- ✅ Página de preços com 5 planos
- ✅ Sistema de assinatura com PagBank
- ✅ Checkout completo em 3 etapas
- ✅ Integração com API do PagBank
- ✅ Webhooks para notificações automáticas
- ✅ Página de sucesso/erro de pagamento

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Conta no PagBank (sandbox ou produção)

## 🔧 Instalação

```bash
# Clonar o repositório
git clone [url-do-repositorio]

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com suas credenciais do PagBank
```

## ⚙️ Configuração do PagBank

1. **Obter credenciais**:
   - Sandbox: https://sandbox.pagseguro.uol.com.br/
   - Produção: https://pagseguro.uol.com.br/

2. **Configurar .env.local**:
   ```env
   PAGBANK_TOKEN=seu_token_aqui
   PAGBANK_API_URL=https://sandbox.api.pagseguro.com
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   PAGBANK_EMAIL=seu_email@exemplo.com
   ```

3. **Criar planos no PagBank**:
   ```bash
   npm run pagbank:setup
   ```

📚 **Documentação completa**: [QUICKSTART_PAGBANK.md](./QUICKSTART_PAGBANK.md)

## 🏃 Executando o Projeto

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar build de produção
npm start

# Linting
npm run lint
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do Projeto

```
emitemax-site/
├── app/                      # Páginas e rotas da aplicação
│   ├── api/                 # API Routes
│   │   └── pagbank/         # Integração PagBank
│   ├── precos/              # Página de preços
│   ├── sucesso/             # Página de sucesso
│   └── ...
├── components/              # Componentes React
│   ├── CheckoutModal.tsx    # Modal de pagamento
│   └── ...
├── types/                   # Tipos TypeScript
│   └── pagbank.ts          # Tipos da API PagBank
├── scripts/                 # Scripts auxiliares
│   └── setup-pagbank-plans.js
└── public/                  # Arquivos estáticos
```

## 🧪 Testando

### Dados de Teste (Sandbox)

**Cartão de Crédito Aprovado**:
```
Número: 4111 1111 1111 1111
Validade: 12/2028
CVV: 123
Nome: TESTE DA SILVA
```

**CPF de Teste**: 123.456.789-09  
**CEP de Teste**: 01310-100

📚 **Mais exemplos**: [TESTES_API_PAGBANK.md](./TESTES_API_PAGBANK.md)

## 📚 Documentação

- [🚀 Quick Start - PagBank](./QUICKSTART_PAGBANK.md)
- [📖 Guia Completo de Integração](./GUIA_PAGBANK.md)
- [🧪 Exemplos de Testes da API](./TESTES_API_PAGBANK.md)
- [📊 Resumo da Implementação](./RESUMO_IMPLEMENTACAO.md)

## 🔐 Segurança

- ✅ Credenciais em variáveis de ambiente
- ✅ Token nunca exposto no frontend
- ✅ Validação de dados no backend
- ✅ HTTPS obrigatório em produção
- ✅ Dados de cartão não armazenados

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório no Vercel
2. Configure as variáveis de ambiente
3. Deploy automático!

### Outras Plataformas

Consulte a [documentação do Next.js](https://nextjs.org/docs/app/building-your-application/deploying).

## 🛠️ Tecnologias

- **Framework**: Next.js 16
- **React**: 19.2
- **TypeScript**: 5
- **Estilização**: Tailwind CSS 4
- **Pagamentos**: PagBank API
- **Formulários**: React Hook Form + Zod
- **HTTP Client**: Axios

## 📞 Suporte

- **Email**: suporte@emitemax.com.br
- **WhatsApp**: (disponível no site)
- **Documentação PagBank**: https://dev.pagseguro.uol.com.br/

## 📄 Licença

Todos os direitos reservados © EmiteMax 2026

---

**Desenvolvido com ❤️ para EmiteMax**

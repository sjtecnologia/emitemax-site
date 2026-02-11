# EmiteMax - Sistema de Emissão de Notas Fiscais

Site institucional e sistema de assinaturas para o EmiteMax, uma plataforma completa de emissão de NFe e NFCe.

## 🚀 Status do Sistema

### ✅ Implementado e Funcionando
- Sistema completo de assinaturas recorrentes
- 5 planos configurados (R$ 60 a R$ 300/mês)
- Integração com Mercado Pago
- Webhooks para notificações de pagamento
- Modal de checkout com formulário completo
- Validação e formatação automática de campos
- Sistema de tickets de suporte

## 📋 Funcionalidades

- ✅ Site institucional responsivo
- ✅ Página de preços com 5 planos
- ✅ Sistema de assinatura com Mercado Pago
- ✅ Checkout completo e seguro
- ✅ Webhooks para notificações automáticas
- ✅ Página de sucesso/erro de pagamento
- ✅ Sistema de contato e suporte via tickets

## 📋 Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Conta no Mercado Pago
- PostgreSQL (para produção)

## 🔧 Instalação

```bash
# Clonar o repositório
git clone [url-do-repositorio]

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env.local
# Edite .env.local com suas credenciais
```

## ⚙️ Configuração

1. **Obter credenciais do Mercado Pago**:
   - Acesse: https://www.mercadopago.com.br/developers
   - Crie uma aplicação
   - Copie as credenciais (Access Token)

2. **Configurar .env.local**:
   ```env
   MERCADOPAGO_ACCESS_TOKEN=seu_access_token_aqui
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   DATABASE_URL=sua_connection_string_postgresql
   ```

3. **Configurar banco de dados**:
   - Consulte [docs/guias/GUIA_BANCO_DE_DADOS.md](docs/guias/GUIA_BANCO_DE_DADOS.md)

📚 **Documentação completa**: [docs/guias/GUIA_MERCADOPAGO.md](docs/guias/GUIA_MERCADOPAGO.md)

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
│   │   └── mercadopago/     # Integração Mercado Pago
│   ├── precos/              # Página de preços
│   ├── sucesso/             # Página de sucesso
│   └── ...
├── components/              # Componentes React
│   ├── PaymentModal.tsx     # Modal de pagamento
│   └── ...
├── types/                   # Tipos TypeScript
├── scripts/                 # Scripts auxiliares
├── docs/                    # Documentação técnica
├── database/                # Scripts SQL
└── public/                  # Arquivos estáticos
```

## 📚 Documentação

- [📖 Guia Mercado Pago](docs/guias/GUIA_MERCADOPAGO.md)
- [🗄️ Guia Banco de Dados](docs/guias/GUIA_BANCO_DE_DADOS.md)
- [🚀 Guia de Deploy VPS](docs/guias/GUIA_DEPLOY_VPS.md)
- [🔗 Guia Webhooks](docs/guias/GUIA_WEBHOOKS.md)
- [📊 Resumo da Implementação](docs/RESUMO_IMPLEMENTACAO.md)

## 🔐 Segurança

- ✅ Credenciais em variáveis de ambiente
- ✅ Token nunca exposto no frontend
- ✅ Validação de dados no backend
- ✅ HTTPS obrigatório em produção
- ✅ Dados de cartão não armazenados

## 🚀 Deploy

### VPS Hostinger

```bash
cd /root/apps/emitemax-site
git pull origin main
npm install
npm run build
pm2 restart emitemax
```

Consulte o [Guia de Deploy VPS](docs/guias/GUIA_DEPLOY_VPS.md) para mais detalhes.

## 🛠️ Tecnologias

- **Framework**: Next.js 16
- **React**: 19.2
- **TypeScript**: 5
- **Estilização**: Tailwind CSS 4
- **Pagamentos**: Mercado Pago
- **Formulários**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Banco de dados**: PostgreSQL

## 📞 Suporte

- **Email**: suporte@emitemax.com.br
- **WhatsApp**: (disponível no site)

## 📄 Licença

Todos os direitos reservados © EmiteMax 2026

---

**Desenvolvido com ❤️ para EmiteMax**

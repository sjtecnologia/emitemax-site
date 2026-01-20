# ✅ Checklist de Configuração - PagBank

Use este checklist para garantir que tudo está configurado corretamente.

## 📋 Antes de Começar

- [ ] Node.js 18+ instalado
- [ ] npm ou yarn instalado
- [ ] Conta no PagBank criada
- [ ] Dependências do projeto instaladas (`npm install`)

---

## 🔑 Credenciais PagBank

### Sandbox (Para Testes)
- [ ] Conta PagSeguro criada em https://pagseguro.uol.com.br/
- [ ] Ambiente Sandbox selecionado nas preferências
- [ ] Token de sandbox gerado
- [ ] Email da conta anotado

### Produção (Quando For ao Ar)
- [ ] Conta PagBank verificada
- [ ] Token de produção gerado
- [ ] Email da conta de produção anotado

---

## ⚙️ Configuração do Projeto

- [ ] Arquivo `.env.local` criado
- [ ] `PAGBANK_TOKEN` configurado
- [ ] `PAGBANK_API_URL` configurado corretamente:
  - Sandbox: `https://sandbox.api.pagseguro.com`
  - Produção: `https://api.pagseguro.com`
- [ ] `NEXT_PUBLIC_APP_URL` configurado
- [ ] `PAGBANK_EMAIL` configurado

### Exemplo de .env.local válido:
```env
PAGBANK_TOKEN=A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0
PAGBANK_API_URL=https://sandbox.api.pagseguro.com
NEXT_PUBLIC_APP_URL=http://localhost:3000
PAGBANK_EMAIL=seu-email@exemplo.com
```

---

## 🏗️ Setup Inicial

- [ ] Servidor de desenvolvimento iniciado (`npm run dev`)
- [ ] Site acessível em http://localhost:3000
- [ ] Página de preços carregando corretamente
- [ ] Planos criados no PagBank (`npm run pagbank:setup`)
- [ ] Script de setup executado sem erros

---

## 🧪 Testes Básicos

### Teste 1: Webhook
```bash
curl http://localhost:3000/api/pagbank/webhook
```
- [ ] Resposta: `{"status":"active",...}`

### Teste 2: Listar Planos
```bash
curl http://localhost:3000/api/pagbank/plans
```
- [ ] Resposta: Lista de planos ou array vazio

### Teste 3: Interface
- [ ] Abrir http://localhost:3000/precos
- [ ] Clicar em "Assinar Agora"
- [ ] Modal de checkout abre
- [ ] Formulário está responsivo
- [ ] Consegue navegar entre as 3 etapas

### Teste 4: Busca de CEP
- [ ] Abrir modal de checkout
- [ ] Ir para etapa 2 (Endereço)
- [ ] Digitar CEP: 01310-100
- [ ] Campos de endereço preenchidos automaticamente

### Teste 5: Formatação Automática
- [ ] CPF/CNPJ formata ao digitar
- [ ] Telefone formata ao digitar
- [ ] Número do cartão formata ao digitar
- [ ] CEP formata ao digitar

---

## 💳 Teste de Pagamento Completo

Use os dados abaixo para um teste completo:

### Dados Pessoais
- **Nome**: João Silva Teste
- **Email**: joao.teste@exemplo.com
- **CPF**: 123.456.789-09
- **Telefone**: (11) 99999-9999

### Endereço
- **CEP**: 01310-100 (deixe buscar automaticamente)
- **Número**: 1000
- **Complemento**: Sala 100 (opcional)

### Cartão
- **Número**: 4111 1111 1111 1111
- **Nome**: JOAO SILVA
- **Validade**: 12/2028
- **CVV**: 123

### Checklist do Teste
- [ ] Preencheu todos os campos
- [ ] Navegou pelas 3 etapas
- [ ] Clicou em "Pagar"
- [ ] Loading apareceu
- [ ] Não houve erros
- [ ] Redirecionado para página de sucesso
- [ ] Página de sucesso exibiu mensagem correta

---

## 🔔 Webhook (Opcional para Testes Locais)

### Usando ngrok
- [ ] ngrok instalado
- [ ] Executou: `ngrok http 3000`
- [ ] Copiou URL do ngrok (ex: https://abc123.ngrok.io)
- [ ] Configurou webhook no PagBank
- [ ] URL do webhook: `https://abc123.ngrok.io/api/pagbank/webhook`

### Teste do Webhook
```bash
curl -X POST http://localhost:3000/api/pagbank/webhook \
  -H "Content-Type: application/json" \
  -d '{"event":"subscription.created","data":{"id":"TEST"}}'
```
- [ ] Resposta: `{"received":true}`
- [ ] Log aparece no terminal

---

## 🐛 Troubleshooting

### Problema: "PAGBANK_TOKEN não configurado"
- [ ] Verificou se .env.local existe
- [ ] Verificou se PAGBANK_TOKEN está definido
- [ ] Reiniciou o servidor (`Ctrl+C` e `npm run dev`)

### Problema: "401 Unauthorized"
- [ ] Token está correto (sem espaços extras)
- [ ] Token é do ambiente correto (sandbox/produção)
- [ ] URL da API corresponde ao ambiente

### Problema: "404 Plan not found"
- [ ] Executou `npm run pagbank:setup`
- [ ] Script executou sem erros
- [ ] Planos foram criados com sucesso

### Problema: Modal não abre
- [ ] Console do navegador não tem erros
- [ ] Importações estão corretas
- [ ] JavaScript está ativado

### Problema: Busca de CEP não funciona
- [ ] Internet está funcionando
- [ ] API ViaCEP está online
- [ ] CEP está no formato correto (00000-000)

---

## 📊 Verificação de Logs

### No Terminal (onde roda npm run dev)
Procure por:
- [ ] `✓ Compiled` - Compilação bem-sucedida
- [ ] `○ GET /api/pagbank/...` - Requisições funcionando
- [ ] Sem erros vermelhos

### No Console do Navegador (F12)
- [ ] Sem erros JavaScript
- [ ] Requisições à API retornando 200
- [ ] Sem avisos críticos

---

## 🚀 Preparação para Produção

Quando estiver pronto para ir ao ar:

### Ambiente
- [ ] Criou conta PagBank de produção
- [ ] Gerou token de produção
- [ ] Atualizou `.env.local` com credenciais de produção
- [ ] Mudou `PAGBANK_API_URL` para produção
- [ ] Atualizou `NEXT_PUBLIC_APP_URL` com domínio real

### Planos
- [ ] Criou planos no ambiente de produção
- [ ] Valores e descrições estão corretos
- [ ] Testou com cartão real (baixo valor)

### Webhook
- [ ] Configurou webhook com URL de produção
- [ ] URL usa HTTPS
- [ ] Testou recebimento de notificações

### Segurança
- [ ] Token não está no código
- [ ] .env.local não está no Git
- [ ] HTTPS configurado
- [ ] Variáveis de ambiente no servidor

### Funcionalidades
- [ ] Testou fluxo completo em produção
- [ ] Emails de confirmação funcionando
- [ ] Página de sucesso funcionando
- [ ] Tratamento de erros funcionando
- [ ] Webhook processando corretamente

---

## ✅ Pronto para Usar!

Se você marcou todos os itens acima, sua integração está completa e pronta para uso!

### 📞 Precisa de ajuda?

**Consulte a documentação:**
- [Quick Start](./QUICKSTART_PAGBANK.md)
- [Guia Completo](./GUIA_PAGBANK.md)
- [Testes de API](./TESTES_API_PAGBANK.md)

**Suporte:**
- Email: suporte@emitemax.com.br
- PagBank: suporte@pagseguro.com.br

---

**Data**: ____/____/______  
**Responsável**: _________________________  
**Status**: [ ] Em Desenvolvimento  [ ] Testado  [ ] Em Produção

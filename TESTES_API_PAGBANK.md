# Exemplos de Teste - API PagBank

## 📝 Coleção de Testes

### 1. Verificar Status do Webhook

```bash
curl http://localhost:3000/api/pagbank/webhook
```

**Resposta esperada:**
```json
{
  "status": "active",
  "message": "Webhook PagBank está ativo e pronto para receber notificações"
}
```

---

### 2. Criar um Plano Manualmente

```bash
curl -X POST http://localhost:3000/api/pagbank/plans \
  -H "Content-Type: application/json" \
  -d '{
    "planId": "plano-teste",
    "name": "Plano de Teste",
    "amount": 9900,
    "interval": {
      "unit": "MONTH",
      "length": 1
    }
  }'
```

---

### 3. Listar Todos os Planos

```bash
curl http://localhost:3000/api/pagbank/plans
```

---

### 4. Criar uma Assinatura (Teste Completo)

```bash
curl -X POST http://localhost:3000/api/pagbank/subscriptions \
  -H "Content-Type: application/json" \
  -d '{
    "plan_id": "plano-basico",
    "reference_id": "TEST-001",
    "customer": {
      "name": "João Silva Teste",
      "email": "joao.teste@exemplo.com",
      "tax_id": "12345678909",
      "phones": [{
        "country": "55",
        "area": "11",
        "number": "999999999",
        "type": "MOBILE"
      }]
    },
    "payment_method": {
      "type": "CREDIT_CARD",
      "card": {
        "number": "4111111111111111",
        "exp_month": "12",
        "exp_year": "2028",
        "security_code": "123",
        "holder": {
          "name": "JOAO SILVA"
        },
        "billing_address": {
          "street": "Avenida Paulista",
          "number": "1000",
          "complement": "Sala 100",
          "locality": "Bela Vista",
          "city": "São Paulo",
          "region_code": "SP",
          "country": "BRA",
          "postal_code": "01310100"
        }
      }
    }
  }'
```

---

### 5. Consultar uma Assinatura

```bash
# Substitua {subscription_id} pelo ID retornado na criação
curl http://localhost:3000/api/pagbank/subscriptions?id={subscription_id}
```

---

### 6. Listar Todas as Assinaturas

```bash
curl http://localhost:3000/api/pagbank/subscriptions
```

---

## 🧪 Dados de Teste do PagBank

### Cartões de Crédito (Sandbox)

#### ✅ Aprovados
```
Visa: 4111 1111 1111 1111
Mastercard: 5555 5555 5555 5544
Elo: 6362 9700 0000 0005 83
Amex: 3782 822463 10005
```

#### ❌ Recusados
```
Visa Recusado: 4012 0010 3844 3335
Mastercard Recusado: 5105 1051 0510 5100
```

#### ⏳ Processamento Manual
```
Análise Manual: 4111 1111 1111 1114
```

### Dados Gerais

- **Validade**: Qualquer data futura (ex: 12/2028)
- **CVV**: Qualquer 3 ou 4 dígitos
- **CPF Teste**: 123.456.789-09 ou 111.111.111-11
- **CNPJ Teste**: 11.111.111/0001-11

### Endereços de Teste

**Endereço 1 - São Paulo**
```
CEP: 01310-100
Rua: Avenida Paulista
Número: 1000
Bairro: Bela Vista
Cidade: São Paulo
Estado: SP
```

**Endereço 2 - Rio de Janeiro**
```
CEP: 20040-020
Rua: Avenida Rio Branco
Número: 156
Bairro: Centro
Cidade: Rio de Janeiro
Estado: RJ
```

---

## 🔄 Testando o Webhook

### Usando ngrok (para testes locais)

1. **Instalar ngrok**
```bash
# macOS
brew install ngrok

# Ou baixe de: https://ngrok.com/download
```

2. **Expor sua porta local**
```bash
ngrok http 3000
```

3. **Copiar a URL gerada** (ex: https://abc123.ngrok.io)

4. **Configurar no PagBank**
   - Acesse: https://sandbox.pagseguro.uol.com.br/
   - Vá em: Minha Conta > Preferências > Notificações
   - URL: `https://abc123.ngrok.io/api/pagbank/webhook`

5. **Simular webhook manualmente**
```bash
curl -X POST https://abc123.ngrok.io/api/pagbank/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event": "subscription.created",
    "data": {
      "id": "SUB_123456",
      "status": "ACTIVE",
      "customer": {
        "name": "João Silva",
        "email": "joao@exemplo.com"
      }
    }
  }'
```

---

## 📊 Verificar Logs

### No Terminal
```bash
# Os logs aparecem automaticamente no terminal onde você rodou `npm run dev`
# Procure por linhas como:
# ✓ Compiled /api/pagbank/subscriptions
# Webhook PagBank recebido: {...}
```

### No Console do Navegador
```javascript
// Abra o DevTools (F12)
// Vá na aba "Console"
// Procure por erros ou mensagens de sucesso
```

---

## 🐛 Debugging

### Erro 401 - Unauthorized
```bash
# Verifique se o token está correto
echo $PAGBANK_TOKEN

# Ou veja no .env.local
cat .env.local
```

### Erro 404 - Not Found
```bash
# O plano precisa existir no PagBank
# Execute o script de setup primeiro:
npm run pagbank:setup
```

### Erro 422 - Validation Error
```bash
# Verifique se todos os campos obrigatórios foram preenchidos
# Confirme o formato dos dados (CPF, telefone, CEP, etc)
```

### Timeout ou sem resposta
```bash
# Verifique se o servidor está rodando
curl http://localhost:3000/api/pagbank/webhook

# Deve retornar: {"status":"active",...}
```

---

## 🔐 Segurança

### ⚠️ NUNCA exponha seu token em:
- Código frontend
- Repositório Git
- Console do navegador
- Logs públicos

### ✅ SEMPRE:
- Use variáveis de ambiente
- Valide dados do webhook
- Use HTTPS em produção
- Implemente rate limiting

---

## 📞 Suporte

**PagBank:**
- Portal: https://pagseguro.uol.com.br/ (selecione ambiente Sandbox)
- Documentação: https://dev.pagseguro.uol.com.br/
- Suporte: suporte@pagseguro.com.br
- Status da API: https://status.pagseguro.uol.com.br/

**EmiteMax:**
- Email: suporte@emitemax.com.br
- WhatsApp: (clique no botão do site)

---

## ✅ Checklist de Teste

- [ ] Webhook responde corretamente
- [ ] Planos criados com sucesso
- [ ] Assinatura criada via interface
- [ ] Assinatura criada via API (cURL)
- [ ] Consulta de assinatura funciona
- [ ] Redirecionamento para página de sucesso
- [ ] Tratamento de erros funcionando
- [ ] Dados formatados corretamente
- [ ] Busca de CEP funcionando
- [ ] Modal responsivo em mobile

---

## 🎓 Próximos Testes

1. **Integração com Banco de Dados**
   - Salvar assinaturas
   - Vincular com usuários
   - Histórico de pagamentos

2. **Notificações por Email**
   - Confirmação de assinatura
   - Avisos de renovação
   - Falhas de pagamento

3. **Gerenciamento de Assinaturas**
   - Cancelar assinatura
   - Pausar/Reativar
   - Alterar plano

4. **Relatórios**
   - Dashboard de assinaturas
   - Receita mensal
   - Taxa de churn

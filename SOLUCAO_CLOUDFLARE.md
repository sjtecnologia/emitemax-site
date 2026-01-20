# ⚠️ Problema com Cloudflare e Possíveis Soluções

## 🔍 Problema Identificado

O PagBank utiliza Cloudflare como proteção, que está bloqueando requisições diretas via Node.js com erro 403. Isso é uma proteção contra bots.

## 💡 Soluções Possíveis

### Solução 1: Usar a Interface Web (Recomendado para Setup Inicial) ✅

**Criar planos manualmente no painel do PagBank:**

1. Acesse: https://pagseguro.uol.com.br/
2. Faça login
3. Vá em: **Ferramentas** > **Recorrência** > **Planos**
4. Clique em "**Criar Plano**"
5. Preencha os dados de cada plano:

#### Plano 1: Pacote Básico
```
Nome: Pacote Básico - EmiteMax
Descrição: Plano básico com 50 NFe/mês
Valor: R$ 60,00
Periodicidade: Mensal
Cobrança: Recorrente (sem limite)
```

#### Plano 2: Pacote Intermediário
```
Nome: Pacote Intermediário - EmiteMax  
Descrição: Plano intermediário com 100 NFe/mês
Valor: R$ 70,00
Periodicidade: Mensal
Cobrança: Recorrente (sem limite)
```

#### Plano 3: Pacote Profissional
```
Nome: Pacote Profissional - EmiteMax
Descrição: Plano profissional com 250 NFe/mês
Valor: R$ 80,00
Periodicidade: Mensal
Cobrança: Recorrente (sem limite)
```

#### Plano 4: Pacote Empresarial
```
Nome: Pacote Empresarial - EmiteMax
Descrição: Plano empresarial com 500 NFe/mês
Valor: R$ 140,00
Periodicidade: Mensal
Cobrança: Recorrente (sem limite)
```

#### Plano 5: Pacote Ilimitado
```
Nome: Pacote Ilimitado - EmiteMax
Descrição: Plano ilimitado com NFe ilimitadas
Valor: R$ 300,00
Periodicidade: Mensal
Cobrança: Recorrente (sem limite)
```

**Depois de criar os planos:**
6. Anote o **ID** de cada plano
7. Atualize o arquivo `app/precos/page.tsx` com os IDs reais

---

### Solução 2: Usar o Postman/Insomnia 🔧

Use uma ferramenta de API que simula um navegador:

**Postman:**
1. Baixe: https://www.postman.com/downloads/
2. Crie uma requisição POST
3. URL: `https://sandbox.api.pagseguro.com/recurring/plans`
4. Headers:
   ```
   Content-Type: application/json
   Authorization: Bearer SEU_TOKEN_AQUI
   User-Agent: Mozilla/5.0
   ```
5. Body (JSON):
   ```json
   {
     "reference_id": "plano-basico",
     "name": "Pacote Básico - EmiteMax",
     "amount": {
       "value": 6000,
       "currency": "BRL"
     },
     "interval": {
       "unit": "MONTH",
       "length": 1
     },
     "charges": 0
   }
   ```

---

### Solução 3: Testar Direto na Aplicação Web 🌐

O sistema web do seu site **não terá esse problema** porque:
- Navegadores enviam headers corretos automaticamente
- Cloudflare permite tráfego de navegadores
- A requisição vem do cliente, não do servidor

**Como testar:**

1. Inicie o servidor:
   ```bash
   npm run dev
   ```

2. Acesse: http://localhost:3000/precos

3. Clique em "**Assinar Agora**" em qualquer plano

4. Preencha o formulário completo

5. A requisição será feita pelo navegador e **funcionará corretamente**

---

### Solução 4: Usar Proxy ou VPN (Avançado) 🔐

Se precisar rodar scripts automatizados:

1. Use um serviço de proxy
2. Configure headers de navegador
3. Adicione delays entre requisições

---

## 🎯 Recomendação

**Para começar a usar o sistema AGORA:**

1. ✅ **Crie os planos manualmente** no painel do PagBank (5 minutos)
2. ✅ **Anote os IDs** dos planos criados  
3. ✅ **Atualize** o arquivo `app/precos/page.tsx`
4. ✅ **Teste o checkout** completo no site

**Por que essa é a melhor opção:**
- ✅ Funciona imediatamente
- ✅ Sem problemas de bloqueio
- ✅ Você precisa criar os planos apenas uma vez
- ✅ O site funcionará perfeitamente após isso

---

## 📝 Como Atualizar os IDs dos Planos

Depois de criar os planos no painel:

1. Abra: `app/precos/page.tsx`

2. Substitua os IDs:

```typescript
const planos: PlanoInfo[] = [
  {
    id: 'PLAN_123ABC',  // ← Cole o ID real aqui
    nome: 'Pacote Básico',
    // ...
  },
  {
    id: 'PLAN_456DEF',  // ← Cole o ID real aqui
    nome: 'Pacote Intermediário',
    // ...
  },
  // ... e assim por diante
]
```

---

## ✅ Verificação

Depois de criar os planos, você pode verificar se estão corretos:

1. Acesse o painel do PagBank
2. Vá em: Ferramentas > Recorrência > Planos
3. Veja a lista de planos criados
4. Cada plano terá um ID único

---

## 🚀 Próximo Passo

**Opção A (Recomendado):**  
Criar planos manualmente no painel → Testar checkout no site

**Opção B:**  
Usar Postman para criar via API → Testar checkout no site

**Importante:** O checkout no site **funcionará normalmente** porque a requisição é feita pelo navegador, não pelo Node.js!

---

## 💬 Dúvidas?

O erro de Cloudflare afeta **apenas** os scripts Node.js rodando localmente. A aplicação web funcionará perfeitamente em:
- ✅ Desenvolvimento (localhost)
- ✅ Produção (site online)
- ✅ Qualquer navegador

---

**Data**: 15 de janeiro de 2026  
**Status**: Problema identificado, soluções disponíveis

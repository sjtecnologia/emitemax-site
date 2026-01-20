# Diagnóstico de Recusa de Pagamento - Mercado Pago

Se o seu cartão real foi recusado imediatamente **sem nem notificar o banco**, é provável que o sistema de segurança (Anti-Fraude) do próprio Mercado Pago tenha bloqueado a transação por suspeita, já que:

1. A conta de vendedor é nova ou recém configurada.
2. O comprador (você) está usando o mesmo IP/Rede do vendedor.
3. Você está tentando comprar em seu próprio site logo após a configuração.

## Soluções

### 1. Tente Outro Cartão ou Dispositivo
Tente realizar a compra pelo celular (usando 4G/5G, não o Wi-Fi) para mudar o IP e o dispositivo.

### 2. Verifique os Logs do Webhook
Vamos verificar se o Mercado Pago enviou o motivo da recusa para o seu Webhook.
Vou criar um script para checar o status dessa transação específica (`142674257704`).

### 3. Configuração de Risco
Em contas novas, o Mercado Pago pode ser rigoroso. Se persistir, você terá que entrar em contato com o suporte deles citando o `payment_id` para liberarem sua conta para transacionar.

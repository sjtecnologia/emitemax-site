const { MercadoPagoConfig, PreApprovalPlan } = require('mercadopago');
require('dotenv').config({ path: '.env.local' });

const client = new MercadoPagoConfig({ 
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN 
});

const preApprovalPlan = new PreApprovalPlan(client);

async function createTestPlan() {
  try {
    const response = await preApprovalPlan.create({
      body: {
        reason: 'Teste Restrito Cartão',
        auto_recurring: {
          frequency: 1,
          frequency_type: 'months',
          transaction_amount: 10,
          currency_id: 'BRL'
        },
        back_url: 'https://emitemax.com.br/sucesso',
        payment_methods_allowed: {
          payment_types: [
            { id: 'credit_card' }
          ],
          payment_methods: []
        }
      }
    });
    console.log('✅ Plano criado com sucesso!');
    console.log('ID:', response.id);
    console.log('Payment Methods Allowed:', JSON.stringify(response.payment_methods_allowed, null, 2));
    
  } catch (error) {
    console.error('❌ Erro ao criar plano:', error);
  }
}

createTestPlan();

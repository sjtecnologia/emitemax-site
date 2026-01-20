const { MercadoPagoConfig, PreApprovalPlan } = require('mercadopago');
require('dotenv').config({ path: '.env.local' });

const client = new MercadoPagoConfig({ 
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN 
});

const preApprovalPlan = new PreApprovalPlan(client);

async function createTestPlan() {
  console.log('Criando Plano de Teste de R$ 1,00...');
  
  try {
    const response = await preApprovalPlan.create({
      body: {
        reason: 'Plano de Teste - EmiteMax',
        auto_recurring: {
          frequency: 1,
          frequency_type: 'months',
          transaction_amount: 1,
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
    
    console.log('✅ Sucesso!');
    console.log('Nome: Plano de Teste - EmiteMax');
    console.log(`ID: ${response.id}`);
    
  } catch (error) {
    console.error('❌ Erro ao criar plano:', error.message || error);
  }
}

createTestPlan();

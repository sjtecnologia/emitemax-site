const { MercadoPagoConfig, PreApprovalPlan } = require('mercadopago');
require('dotenv').config({ path: '.env.local' });

const client = new MercadoPagoConfig({ 
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN 
});

const preApprovalPlan = new PreApprovalPlan(client);

const planIds = [
  '733f440d09fc42d29e937c40b34eb413',
  'd8e018636a064c258cfbd83cb89f39c3',
  'd3e2068a60ba4dba8533c492e1581031',
  '0ee22f3b8d954a8387ac83dd30303e38',
  '76cbd1ba43d943fe8f144b5e2c5d47a1'
];

async function updatePlans() {
  console.log('Iniciando atualização dos planos para permitir APENAS CARTÃO DE CRÉDITO...');
  
  for (const id of planIds) {
    try {
      console.log(`Atualizando plano ${id}...`);
      
      await preApprovalPlan.update({
        id: id,
        body: {
          payment_methods_allowed: {
            payment_types: [
              { id: 'credit_card' } 
            ],
            payment_methods: [] 
          }
        }
      });
      console.log(`✅ Plano ${id} atualizado com sucesso!`);
      
    } catch (error) {
      console.error(`❌ Erro ao atualizar plano ${id}:`, error.message || error);
      if (error.cause) console.error('Causa:', JSON.stringify(error.cause, null, 2));
      if (error.response) console.error('Response:', JSON.stringify(error.response, null, 2));
      // Try to read the simple 'api_response' if available in this SDK version
      if (error.api_response) console.error('API Response:', JSON.stringify(error.api_response, null, 2)); 
    }
  }
}

updatePlans();

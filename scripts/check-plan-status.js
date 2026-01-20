const { MercadoPagoConfig, PreApprovalPlan } = require('mercadopago');
require('dotenv').config({ path: '.env.local' });

const client = new MercadoPagoConfig({ 
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN 
});

const preApprovalPlan = new PreApprovalPlan(client);

// ID do plano básico mencionado nos logs anteriores
const planId = '733f440d09fc42d29e937c40b34eb413'; 

async function checkPlan() {
  try {
    const plan = await preApprovalPlan.get({ id: planId });
    console.log('--- Status do Plano ---');
    console.log('ID:', plan.id);
    console.log('Nome:', plan.reason);
    console.log('Status:', plan.status);
    console.log('Auto Recurring:', plan.auto_recurring);
    console.log('Back URL:', plan.back_url);
  } catch (error) {
    console.error('Erro ao consultar plano:', error);
  }
}

checkPlan();

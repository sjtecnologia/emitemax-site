const { MercadoPagoConfig, PreApprovalPlan } = require('mercadopago');
require('dotenv').config({ path: '.env.local' });

const client = new MercadoPagoConfig({ 
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN 
});

const preApprovalPlan = new PreApprovalPlan(client);

const PLANS = [
  {
    key: 'plano-basico',
    name: 'EmiteMax - Pacote Básico',
    price: 60,
  },
  {
    key: 'plano-intermediario',
    name: 'EmiteMax - Pacote Intermediário',
    price: 70,
  },
  {
    key: 'plano-profissional',
    name: 'EmiteMax - Pacote Profissional',
    price: 80,
  },
  {
    key: 'plano-empresarial',
    name: 'EmiteMax - Pacote Empresarial',
    price: 140,
  },
  {
    key: 'plano-ilimitado',
    name: 'EmiteMax - Pacote Ilimitado',
    price: 300,
  }
];

async function createPlans() {
  console.log('Iniciando RECRIACAO dos planos (Cartão APENAS)...');
  
  const results = {};

  for (const plan of PLANS) {
    try {
      console.log(`Criando plano: ${plan.name}...`);
      
      const response = await preApprovalPlan.create({
        body: {
          reason: plan.name,
          auto_recurring: {
            frequency: 1,
            frequency_type: 'months',
            transaction_amount: plan.price,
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
      
      console.log(`✅ Sucesso! ID: ${response.id}`);
      results[plan.key] = response.id;
      
    } catch (error) {
      console.error(`❌ Erro ao criar plano ${plan.name}:`, error.message || error);
    }
  }

  console.log('\n--- NOVOS IDs GERADOS ---');
  for (const [key, id] of Object.entries(results)) {
    console.log(`${key}: ${id}`);
  }
}

createPlans();

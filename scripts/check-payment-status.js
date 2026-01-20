const { MercadoPagoConfig, Payment } = require('mercadopago');
require('dotenv').config({ path: '.env.local' });

const client = new MercadoPagoConfig({ 
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN 
});

const payment = new Payment(client);

const paymentId = '142674257704';

async function checkPayment() {
  console.log(`Verificando pagamento #${paymentId}...`);
  try {
    const response = await payment.get({ id: paymentId });
    
    console.log('--- Detalhes do Pagamento ---');
    console.log(`ID: ${response.id}`);
    console.log(`Status: ${response.status}`);
    console.log(`Detalhe do Status: ${response.status_detail}`);
    console.log(`Descrição: ${response.description}`);
    console.log(`Método: ${response.payment_method_id} (${response.payment_type_id})`);
    
    if (response.card) {
        console.log(`Cartão: ${response.card.first_six_digits}xxxxxx${response.card.last_four_digits}`);
        console.log(`Titular: ${response.card.cardholder?.name}`);
    }

    if (response.status_detail === 'cc_rejected_high_risk') {
        console.log('\n🚨 MOTIVO: Alto Risco (Recusado pelo sistema Antifraude do Mercado Pago).');
        console.log('Isso é comum quando o vendedor tenta comprar no próprio site ou usando o mesmo IP/Dispositivo.');
    } else if (response.status_detail === 'cc_rejected_bad_filled_other') {
        console.log('\n🚨 MOTIVO: Dados incorretos do cartão.');
    } else {
        console.log(`\nMotivo da Recusa: ${response.status_detail}`);
    }

  } catch (error) {
    console.error('Erro ao buscar pagamento:', error.message || error);
  }
}

checkPayment();

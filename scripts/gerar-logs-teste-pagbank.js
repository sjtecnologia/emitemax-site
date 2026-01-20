const axios = require('axios');
const fs = require('fs');

// Configuração - TOKEN SANDBOX (fornecido pelo Gabriel - Time de Integração PagBank)
const PAGBANK_TOKEN = '2eca7a57-49b2-4ee3-99c2-40504e04f046bd3542ee4a70809d16152414b3c77f0af100-f180-4c02-962f-5825580f751c';
const SANDBOX_URL = 'https://sandbox.api.assinaturas.pagseguro.com';

// Array para armazenar todos os logs
const logs = [];

function addLog(title, data) {
  const timestamp = new Date().toISOString();
  logs.push({
    timestamp,
    title,
    data
  });
  console.log(`\n${'='.repeat(80)}`);
  console.log(`[${timestamp}] ${title}`);
  console.log('='.repeat(80));
  console.log(JSON.stringify(data, null, 2));
}

async function testarCriarPlano() {
  const planoTeste = {
    reference_id: `EMITEMAX_BASICO_TEST_${Date.now()}`,
    name: 'EmiteMax - Plano Básico (TESTE)',
    description: 'Plano básico para teste de integração - 50 NFe/NFCe por mês, 1 usuário, 1 empresa',
    amount: {
      value: 6000, // R$ 60,00 em centavos
      currency: 'BRL'
    },
    interval: {
      unit: 'MONTH',
      length: 1
    },
    trial: {
      enabled: false
    },
    payment_method: ['CREDIT_CARD', 'BOLETO']
  };

  const config = {
    method: 'post',
    url: `${SANDBOX_URL}/plans`,
    headers: {
      'Authorization': `Bearer ${PAGBANK_TOKEN}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'x-api-version': '2.0'
    },
    data: planoTeste
  };

  // Log da requisição
  addLog('REQUISIÇÃO - Criar Plano', {
    method: config.method.toUpperCase(),
    url: config.url,
    headers: {
      ...config.headers,
      'Authorization': 'Bearer [TOKEN_OCULTO]'
    },
    body: config.data
  });

  try {
    const response = await axios(config);
    
    // Log da resposta de sucesso
    addLog('RESPOSTA - Sucesso', {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      body: response.data
    });

    return { success: true, data: response.data };
  } catch (error) {
    // Log da resposta de erro
    if (error.response) {
      addLog('RESPOSTA - Erro HTTP', {
        status: error.response.status,
        statusText: error.response.statusText,
        headers: error.response.headers,
        body: error.response.data
      });
    } else if (error.request) {
      addLog('ERRO - Sem Resposta do Servidor', {
        message: error.message,
        request: {
          method: error.config?.method,
          url: error.config?.url
        }
      });
    } else {
      addLog('ERRO - Configuração da Requisição', {
        message: error.message,
        stack: error.stack
      });
    }

    return { success: false, error: error.message };
  }
}

async function testarListarPlanos() {
  const config = {
    method: 'get',
    url: `${SANDBOX_URL}/plans`,
    headers: {
      'Authorization': `Bearer ${PAGBANK_TOKEN}`,
      'Accept': 'application/json',
      'x-api-version': '2.0'
    }
  };

  // Log da requisição
  addLog('REQUISIÇÃO - Listar Planos', {
    method: config.method.toUpperCase(),
    url: config.url,
    headers: {
      ...config.headers,
      'Authorization': 'Bearer [TOKEN_OCULTO]'
    }
  });

  try {
    const response = await axios(config);
    
    // Log da resposta de sucesso
    addLog('RESPOSTA - Sucesso', {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      body: response.data
    });

    return { success: true, data: response.data };
  } catch (error) {
    // Log da resposta de erro
    if (error.response) {
      addLog('RESPOSTA - Erro HTTP', {
        status: error.response.status,
        statusText: error.response.statusText,
        headers: error.response.headers,
        body: error.response.data
      });
    } else if (error.request) {
      addLog('ERRO - Sem Resposta do Servidor', {
        message: error.message,
        request: {
          method: error.config?.method,
          url: error.config?.url
        }
      });
    } else {
      addLog('ERRO - Configuração da Requisição', {
        message: error.message,
        stack: error.stack
      });
    }

    return { success: false, error: error.message };
  }
}

async function testarCriarAssinatura(planId) {
  const assinaturaTeste = {
    plan: {
      id: planId
    },
    customer: {
      name: 'João da Silva Teste',
      email: 'joao.teste@example.com',
      tax_id: '12345678909',
      phones: [
        {
          country: '55',
          area: '11',
          number: '987654321',
          type: 'MOBILE'
        }
      ]
    },
    payment_method: {
      type: 'CREDIT_CARD',
      card: {
        number: '4111111111111111',
        exp_month: '12',
        exp_year: '2030',
        holder: {
          name: 'JOAO DA SILVA'
        },
        security_code: '123'
      }
    },
    billing_info: {
      address: {
        street: 'Rua Teste',
        number: '123',
        complement: 'Apto 45',
        locality: 'Centro',
        city: 'São Paulo',
        region_code: 'SP',
        country: 'BRA',
        postal_code: '01310100'
      }
    }
  };

  const config = {
    method: 'post',
    url: `${SANDBOX_URL}/subscriptions`,
    headers: {
      'Authorization': `Bearer ${PAGBANK_TOKEN}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'x-api-version': '2.0'
    },
    data: assinaturaTeste
  };

  // Log da requisição
  addLog('REQUISIÇÃO - Criar Assinatura', {
    method: config.method.toUpperCase(),
    url: config.url,
    headers: {
      ...config.headers,
      'Authorization': 'Bearer [TOKEN_OCULTO]'
    },
    body: config.data
  });

  try {
    const response = await axios(config);
    
    // Log da resposta de sucesso
    addLog('RESPOSTA - Sucesso', {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      body: response.data
    });

    return { success: true, data: response.data };
  } catch (error) {
    // Log da resposta de erro
    if (error.response) {
      addLog('RESPOSTA - Erro HTTP', {
        status: error.response.status,
        statusText: error.response.statusText,
        headers: error.response.headers,
        body: error.response.data
      });
    } else if (error.request) {
      addLog('ERRO - Sem Resposta do Servidor', {
        message: error.message,
        request: {
          method: error.config?.method,
          url: error.config?.url
        }
      });
    } else {
      addLog('ERRO - Configuração da Requisição', {
        message: error.message,
        stack: error.stack
      });
    }

    return { success: false, error: error.message };
  }
}

async function executarTestes() {
  console.log('\n' + '█'.repeat(80));
  console.log('███ TESTES DE INTEGRAÇÃO - PAGBANK ASSINATURAS API (SANDBOX) ███');
  console.log('█'.repeat(80));
  console.log(`Data/Hora: ${new Date().toLocaleString('pt-BR')}`);
  console.log(`Token: ${PAGBANK_TOKEN.substring(0, 20)}...${PAGBANK_TOKEN.substring(PAGBANK_TOKEN.length - 20)}`);
  console.log(`Ambiente: SANDBOX (${SANDBOX_URL})`);
  console.log('█'.repeat(80));

  // Teste 1: Listar Planos
  console.log('\n\n### TESTE 1: Listar Planos Existentes ###');
  await testarListarPlanos();
  await new Promise(resolve => setTimeout(resolve, 2000)); // Aguardar 2s

  // Teste 2: Criar Plano
  console.log('\n\n### TESTE 2: Criar Novo Plano ###');
  const resultadoCriarPlano = await testarCriarPlano();
  await new Promise(resolve => setTimeout(resolve, 2000)); // Aguardar 2s

  // Teste 3: Criar Assinatura (se o plano foi criado com sucesso)
  if (resultadoCriarPlano.success && resultadoCriarPlano.data?.id) {
    console.log('\n\n### TESTE 3: Criar Assinatura no Plano Criado ###');
    await testarCriarAssinatura(resultadoCriarPlano.data.id);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Aguardar 2s
  } else if (resultadoCriarPlano.success === false) {
    // Tentar criar assinatura em um plano manual existente
    console.log('\n\n### TESTE 3: Criar Assinatura em Plano Manual Existente ###');
    const planIdManual = '2701CF9C-2929-8EAD-D412-3FAE02D74DF6'; // Plano Básico criado manualmente
    await testarCriarAssinatura(planIdManual);
  }

  // Gerar relatório final
  console.log('\n\n' + '█'.repeat(80));
  console.log('███ RELATÓRIO FINAL DOS TESTES ███');
  console.log('█'.repeat(80));

  const resumo = {
    dataHora: new Date().toISOString(),
    ambiente: 'SANDBOX',
    url: SANDBOX_URL,
    totalTestes: logs.length,
    testes: logs.map(log => ({
      timestamp: log.timestamp,
      titulo: log.title,
      sucesso: !log.title.includes('ERRO')
    }))
  };

  console.log(JSON.stringify(resumo, null, 2));

  // Salvar logs em arquivo
  const nomeArquivo = `logs-teste-pagbank-${Date.now()}.json`;
  const conteudo = {
    informacoes: {
      data: new Date().toISOString(),
      ambiente: 'SANDBOX',
      url: SANDBOX_URL,
      token: `${PAGBANK_TOKEN.substring(0, 20)}...${PAGBANK_TOKEN.substring(PAGBANK_TOKEN.length - 20)}`,
      tokenCompleto: PAGBANK_TOKEN
    },
    logs: logs
  };

  fs.writeFileSync(nomeArquivo, JSON.stringify(conteudo, null, 2));
  console.log(`\n✅ Logs salvos em: ${nomeArquivo}`);

  // Também salvar em formato markdown para facilitar leitura
  const nomeArquivoMd = `LOGS_TESTE_PAGBANK_${new Date().toISOString().split('T')[0]}.md`;
  let conteudoMd = `# LOGS DE TESTE - PAGBANK ASSINATURAS API (SANDBOX)\n\n`;
  conteudoMd += `**Data/Hora:** ${new Date().toLocaleString('pt-BR')}\n`;
  conteudoMd += `**Ambiente:** SANDBOX\n`;
  conteudoMd += `**URL Base:** ${SANDBOX_URL}\n`;
  conteudoMd += `**Token:** ${PAGBANK_TOKEN}\n`;
  conteudoMd += `**Email:** contato@4youpet.com.br\n\n`;
  conteudoMd += `---\n\n`;

  logs.forEach((log, index) => {
    conteudoMd += `## ${index + 1}. ${log.title}\n\n`;
    conteudoMd += `**Timestamp:** ${log.timestamp}\n\n`;
    conteudoMd += `\`\`\`json\n${JSON.stringify(log.data, null, 2)}\n\`\`\`\n\n`;
    conteudoMd += `---\n\n`;
  });

  fs.writeFileSync(nomeArquivoMd, conteudoMd);
  console.log(`✅ Logs em Markdown salvos em: ${nomeArquivoMd}`);

  console.log('\n' + '█'.repeat(80));
  console.log('███ TESTES CONCLUÍDOS ███');
  console.log('█'.repeat(80) + '\n');
}

// Executar testes
executarTestes().catch(error => {
  console.error('Erro ao executar testes:', error);
  process.exit(1);
});

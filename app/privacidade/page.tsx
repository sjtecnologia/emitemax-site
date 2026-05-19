import Header from '@/components/Header'
import Footer from '@/components/Footer'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política de Privacidade | EmiteMax',
  description:
    'Saiba como o EmiteMax coleta, usa e protege seus dados pessoais em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018).',
  keywords: [
    'política de privacidade EmiteMax',
    'LGPD',
    'proteção de dados NFe',
    'privacidade sistema fiscal',
  ],
  alternates: {
    canonical: 'https://emitemax.com.br/privacidade/',
  },
  openGraph: {
    url: 'https://emitemax.com.br/privacidade/',
    title: 'Política de Privacidade | EmiteMax',
    description:
      'Como o EmiteMax coleta, usa e protege seus dados em conformidade com a LGPD.',
  },
}

export default function Privacidade() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Política de Privacidade
          </h1>

          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introdução</h2>
              <p className="text-gray-700 leading-relaxed">
                A EmiteMax está comprometida em proteger a privacidade dos dados de seus usuários, 
                em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018). 
                Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos 
                suas informações pessoais.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Informações que Coletamos</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Coletamos os seguintes tipos de dados:
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.1 Dados de Cadastro</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                <li>Nome completo e nome da empresa</li>
                <li>CPF/CNPJ</li>
                <li>Email e telefone</li>
                <li>Endereço completo</li>
                <li>Inscrição Estadual e Municipal</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.2 Dados Fiscais</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                <li>Certificados digitais (A1/A3)</li>
                <li>Informações de produtos e serviços</li>
                <li>Dados de notas fiscais emitidas</li>
                <li>Códigos NCM, CFOP, CST</li>
                <li>Valores, impostos e destinatários</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.3 Dados de Uso</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                <li>Endereço IP e localização</li>
                <li>Logs de acesso e atividades</li>
                <li>Dispositivo e navegador utilizados</li>
                <li>Páginas visitadas e funcionalidades utilizadas</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.4 Dados de Pagamento</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Informações de cartão de crédito (criptografadas)</li>
                <li>Histórico de pagamentos</li>
                <li>Método de pagamento preferido</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Como Usamos suas Informações</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Utilizamos seus dados para:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Fornecer e operar nossos serviços de emissão de notas fiscais</li>
                <li>Processar transações e pagamentos</li>
                <li>Enviar notas fiscais e documentos por email</li>
                <li>Oferecer suporte técnico e atendimento ao cliente</li>
                <li>Melhorar nossos serviços e desenvolver novas funcionalidades</li>
                <li>Treinar modelos de IA para sugestão de NCM (dados anonimizados)</li>
                <li>Cumprir obrigações legais e fiscais</li>
                <li>Prevenir fraudes e garantir a segurança da plataforma</li>
                <li>Enviar comunicações sobre atualizações e novidades</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Base Legal para Processamento</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Processamos seus dados com base em:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li><strong>Consentimento:</strong> Você nos autoriza expressamente ao criar sua conta</li>
                <li><strong>Execução de Contrato:</strong> Necessário para fornecer nossos serviços</li>
                <li><strong>Obrigação Legal:</strong> Cumprimento de exigências fiscais e tributárias</li>
                <li><strong>Interesse Legítimo:</strong> Melhoria de serviços e prevenção de fraudes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Compartilhamento de Dados</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Compartilhamos seus dados apenas nas seguintes situações:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li><strong>SEFAZ:</strong> Transmissão obrigatória de notas fiscais aos órgãos fiscais</li>
                <li><strong>Receita Federal:</strong> Cumprimento de obrigações tributárias</li>
                <li><strong>Provedores de Serviço:</strong> Empresas que nos auxiliam (hospedagem, pagamento, email)</li>
                <li><strong>Ordem Judicial:</strong> Quando exigido por lei ou autoridades competentes</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Nunca vendemos ou alugamos suas informações pessoais a terceiros para fins comerciais.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Segurança dos Dados</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Implementamos medidas de segurança técnicas e organizacionais:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Criptografia SSL/TLS para transmissão de dados</li>
                <li>Criptografia de dados sensíveis em repouso</li>
                <li>Firewalls e sistemas de detecção de intrusão</li>
                <li>Autenticação de dois fatores (2FA) disponível</li>
                <li>Backups regulares e redundância de servidores</li>
                <li>Acesso restrito aos dados apenas por pessoal autorizado</li>
                <li>Auditorias de segurança periódicas</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Retenção de Dados</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Mantemos seus dados pelo tempo necessário para:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li><strong>Notas Fiscais:</strong> 5 anos (conforme legislação fiscal)</li>
                <li><strong>Dados Cadastrais:</strong> Enquanto a conta estiver ativa + 5 anos</li>
                <li><strong>Logs de Acesso:</strong> 6 meses</li>
                <li><strong>Dados de Pagamento:</strong> Conforme exigências legais e contratuais</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Após esses períodos, os dados são anonimizados ou excluídos de forma segura.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Seus Direitos (LGPD)</h2>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                <p className="text-blue-800 font-semibold">📋 Você tem os seguintes direitos:</p>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li><strong>Acesso:</strong> Solicitar cópia de todos os seus dados</li>
                <li><strong>Correção:</strong> Atualizar ou corrigir informações incorretas</li>
                <li><strong>Exclusão:</strong> Solicitar a remoção de seus dados (ressalvadas obrigações legais)</li>
                <li><strong>Portabilidade:</strong> Receber seus dados em formato estruturado</li>
                <li><strong>Revogação:</strong> Retirar consentimento a qualquer momento</li>
                <li><strong>Informação:</strong> Saber com quem compartilhamos seus dados</li>
                <li><strong>Oposição:</strong> Se opor a determinados tratamentos</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Para exercer seus direitos, entre em contato através do email: 
                <strong> contato@emitemax.com.br</strong>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Cookies</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Utilizamos cookies para:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Manter sua sessão ativa (cookies essenciais)</li>
                <li>Lembrar suas preferências</li>
                <li>Analisar o uso da plataforma (Google Analytics)</li>
                <li>Melhorar a experiência do usuário</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Você pode configurar seu navegador para bloquear cookies, mas isso pode afetar 
                algumas funcionalidades da plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Uso de Inteligência Artificial</h2>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-4">
                <p className="text-purple-800 font-semibold">🤖 Sobre nosso uso de IA</p>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Utilizamos IA para sugestão automática de códigos NCM:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Os modelos são treinados com dados <strong>anonimizados</strong></li>
                <li>Não identificamos produtos a usuários específicos nos dados de treinamento</li>
                <li>As sugestões não contêm informações pessoais</li>
                <li>Você pode optar por não utilizar esta funcionalidade</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Menores de Idade</h2>
              <p className="text-gray-700 leading-relaxed">
                Nossos serviços são destinados exclusivamente a maiores de 18 anos. Não coletamos 
                intencionalmente dados de menores. Se identificarmos tal situação, excluiremos os 
                dados imediatamente.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Transferência Internacional de Dados</h2>
              <p className="text-gray-700 leading-relaxed">
                Seus dados são armazenados em servidores localizados no Brasil. Caso seja necessário 
                transferir dados para outros países, garantiremos que existam salvaguardas adequadas 
                de proteção.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Alterações nesta Política</h2>
              <p className="text-gray-700 leading-relaxed">
                Podemos atualizar esta Política de Privacidade periodicamente. Alterações significativas 
                serão comunicadas por email com 15 dias de antecedência. Recomendamos revisar esta 
                página regularmente.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Encarregado de Dados (DPO)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nosso Encarregado de Proteção de Dados está disponível para esclarecer dúvidas:
              </p>
              <ul className="list-none text-gray-700 space-y-2">
                <li><strong>Email:</strong> contato@emitemax.com.br</li>
                <li><strong>Prazo de resposta:</strong> Até 15 dias úteis</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Autoridade Nacional de Proteção de Dados (ANPD)</h2>
              <p className="text-gray-700 leading-relaxed">
                Você também pode registrar reclamações junto à ANPD em caso de tratamento inadequado 
                de dados pessoais: <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.gov.br/anpd</a>
              </p>
            </section>

            <div className="border-t pt-6 mt-8">
              <p className="text-sm text-gray-500 text-center">
                Última atualização: Dezembro de 2024
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

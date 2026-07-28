import Header from '@/components/Header'
import Footer from '@/components/Footer'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Termos de Uso | EmiteMax',
  description:
    'Leia os Termos de Uso da plataforma EmiteMax. Saiba seus direitos e obrigações ao utilizar nosso sistema de emissão de NFe e NFCe.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://emitemax.com.br/termos/',
  },
  openGraph: {
    url: 'https://emitemax.com.br/termos/',
    title: 'Termos de Uso | EmiteMax',
    description:
      'Leia os Termos de Uso da plataforma EmiteMax. Direitos e obrigações ao utilizar o sistema de emissão de NFe.',
  },
}

export default function Termos() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Termos de Uso
          </h1>

          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Aceitação dos Termos</h2>
              <p className="text-gray-700 leading-relaxed">
                Ao acessar e utilizar a plataforma EmiteMax, você concorda com estes Termos de Uso. 
                Se você não concordar com algum termo, não utilize nossos serviços.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Descrição do Serviço</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                A EmiteMax é uma plataforma de emissão de Notas Fiscais Eletrônicas (NFe e NFCe) que oferece:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Emissão de Nota Fiscal Eletrônica (NFe) modelo 55</li>
                <li>Emissão de Nota Fiscal de Consumidor Eletrônica (NFCe) modelo 65</li>
                <li>Sugestões automáticas de código NCM por Inteligência Artificial</li>
                <li>Cálculo automático de IBS e CBS para o regime CRT 3</li>
                <li>Armazenamento e envio automático por email</li>
                <li>Suporte a certificados digitais A1 e A3</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Cadastro e Conta do Usuário</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Para utilizar nossos serviços, você deve:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Fornecer informações verdadeiras, atuais e completas</li>
                <li>Manter suas credenciais de acesso em sigilo</li>
                <li>Ser responsável por todas as atividades realizadas em sua conta</li>
                <li>Notificar-nos imediatamente sobre qualquer uso não autorizado</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Uso Aceitável</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Você concorda em NÃO utilizar a plataforma para:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Emitir notas fiscais com informações falsas ou fraudulentas</li>
                <li>Violar qualquer lei ou regulamento aplicável</li>
                <li>Transmitir vírus ou códigos maliciosos</li>
                <li>Tentar acessar áreas restritas do sistema</li>
                <li>Fazer engenharia reversa ou copiar o software</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Certificados Digitais</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Para emissão de notas fiscais, é necessário um certificado digital válido (A1 ou A3):
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Você é responsável pela validade e renovação do seu certificado</li>
                <li>O certificado deve estar dentro do prazo de validade</li>
                <li>A EmiteMax não se responsabiliza por problemas com certificados vencidos ou inválidos</li>
                <li>As informações do certificado devem corresponder aos dados cadastrais</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Pagamentos e Planos</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nossos serviços são oferecidos mediante pagamento mensal:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Os valores são cobrados mensalmente, conforme o plano escolhido</li>
                <li>O pagamento deve ser efetuado até a data de vencimento</li>
                <li>Atrasos podem resultar na suspensão temporária do serviço</li>
                <li>Não há reembolso proporcional em caso de cancelamento</li>
                <li>Os preços podem ser alterados mediante aviso prévio de 30 dias</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Sugestões de NCM por Inteligência Artificial</h2>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4">
                <p className="text-yellow-800 font-semibold">⚠️ IMPORTANTE: Disclaimer sobre NCM</p>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                A funcionalidade de sugestão de código NCM por IA é oferecida como uma ferramenta auxiliar:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>As sugestões são geradas por algoritmos de aprendizado de máquina</li>
                <li>Podem conter erros ou imprecisões</li>
                <li>NÃO substituem a análise profissional de um contador ou classificador fiscal</li>
                <li>O usuário é EXCLUSIVAMENTE responsável pela validação e escolha final do NCM</li>
                <li>A EmiteMax não se responsabiliza por penalidades decorrentes de classificação incorreta</li>
                <li>Recomendamos sempre consultar um profissional qualificado</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cálculo de IBS e CBS (CRT 3)</h2>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                <p className="text-blue-800 font-semibold">ℹ️ Informações sobre IBS/CBS</p>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                A funcionalidade de cálculo automático de IBS e CBS está disponível exclusivamente para empresas do regime CRT 3:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Os cálculos seguem as regras da Lei Complementar 214/2025</li>
                <li>São aplicadas as alíquotas padrão (10% IBS-UF e 90% CBS)</li>
                <li>As reduções percentuais são consideradas quando aplicáveis</li>
                <li>O usuário deve validar os valores calculados antes da emissão</li>
                <li>Casos especiais podem requerer ajustes manuais</li>
                <li>A EmiteMax não se responsabiliza por interpretações específicas da legislação</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Disponibilidade do Serviço</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nos esforçamos para manter o serviço disponível 24/7, porém:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Podem ocorrer manutenções programadas (com aviso prévio)</li>
                <li>Interrupções não programadas podem acontecer</li>
                <li>Indisponibilidade da SEFAZ está fora do nosso controle</li>
                <li>Não garantimos 100% de uptime</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Limitação de Responsabilidade</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                A EmiteMax não será responsável por:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Perdas financeiras decorrentes de uso incorreto da plataforma</li>
                <li>Multas ou penalidades aplicadas pela Receita Federal ou SEFAZ</li>
                <li>Erros ou omissões nas informações fornecidas pelo usuário</li>
                <li>Problemas com certificados digitais ou infraestrutura de terceiros</li>
                <li>Danos indiretos, incidentais ou consequenciais</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Propriedade Intelectual</h2>
              <p className="text-gray-700 leading-relaxed">
                Todo o conteúdo da plataforma (código, design, textos, logos) é propriedade da EmiteMax 
                e protegido por leis de direitos autorais. É proibida a reprodução sem autorização prévia.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Modificações dos Termos</h2>
              <p className="text-gray-700 leading-relaxed">
                Reservamos o direito de modificar estes termos a qualquer momento. Alterações significativas 
                serão comunicadas por email com 15 dias de antecedência.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Rescisão</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Você pode cancelar sua conta a qualquer momento. Nós podemos suspender ou encerrar 
                sua conta em caso de violação destes termos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Lei Aplicável</h2>
              <p className="text-gray-700 leading-relaxed">
                Estes termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca da 
                sede da empresa para dirimir quaisquer controvérsias.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Contato</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Para dúvidas sobre estes Termos de Uso, entre em contato:
              </p>
              <ul className="list-none text-gray-700 space-y-2">
                <li><strong>Email:</strong> contato@emitemax.com.br</li>
                <li><strong>WhatsApp:</strong> (17) 99752-6150</li>
              </ul>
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

<?php
// Habilitar exibição de erros para debug
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);

// Headers CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Responder OPTIONS para CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Só aceitar POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido']);
    exit();
}

try {
    // Pegar dados do POST
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('JSON inválido: ' . json_last_error_msg());
    }
    
    // Validar campos
    $nome = isset($data['nome']) ? trim($data['nome']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $telefone = isset($data['telefone']) ? trim($data['telefone']) : 'Não informado';
    $empresa = isset($data['empresa']) ? trim($data['empresa']) : 'Não informada';
    $mensagem = isset($data['mensagem']) ? trim($data['mensagem']) : '';
    
    // Validações
    if (empty($nome)) {
        throw new Exception('Nome é obrigatório');
    }
    
    if (empty($email)) {
        throw new Exception('Email é obrigatório');
    }
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new Exception('Email inválido');
    }
    
    if (empty($mensagem)) {
        throw new Exception('Mensagem é obrigatória');
    }
    
    // Sanitizar dados
    $nome = htmlspecialchars($nome, ENT_QUOTES, 'UTF-8');
    $email_clean = filter_var($email, FILTER_SANITIZE_EMAIL);
    $telefone = htmlspecialchars($telefone, ENT_QUOTES, 'UTF-8');
    $empresa = htmlspecialchars($empresa, ENT_QUOTES, 'UTF-8');
    $mensagem_clean = htmlspecialchars($mensagem, ENT_QUOTES, 'UTF-8');
    
    // Configurar email
    $to = 'contato@emitemax.com.br';
    $subject = 'Novo contato de ' . $nome . ' - Site EmiteMax';
    
    // Corpo do email em HTML
    $html_body = '<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Novo Contato</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); padding: 30px; text-align: center;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Novo Contato do Site</h1>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 30px;">
                            <h2 style="color: #2563eb; margin-top: 0; font-size: 20px;">Dados do Contato</h2>
                            
                            <table width="100%" cellpadding="10" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 20px 0;">
                                <tr>
                                    <td style="border-bottom: 1px solid #e5e7eb; padding: 15px;">
                                        <strong style="color: #374151;">Nome:</strong><br>
                                        <span style="color: #6b7280;">' . $nome . '</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="border-bottom: 1px solid #e5e7eb; padding: 15px;">
                                        <strong style="color: #374151;">Email:</strong><br>
                                        <a href="mailto:' . $email_clean . '" style="color: #2563eb; text-decoration: none;">' . $email_clean . '</a>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="border-bottom: 1px solid #e5e7eb; padding: 15px;">
                                        <strong style="color: #374151;">Telefone:</strong><br>
                                        <span style="color: #6b7280;">' . $telefone . '</span>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 15px;">
                                        <strong style="color: #374151;">Empresa:</strong><br>
                                        <span style="color: #6b7280;">' . $empresa . '</span>
                                    </td>
                                </tr>
                            </table>
                            
                            <h3 style="color: #374151; margin-top: 30px; font-size: 18px;">Mensagem:</h3>
                            <div style="background-color: #ffffff; border-left: 4px solid #2563eb; padding: 20px; margin: 10px 0; border-radius: 4px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                                <p style="color: #374151; line-height: 1.6; margin: 0; white-space: pre-wrap;">' . nl2br($mensagem_clean) . '</p>
                            </div>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f8f9fa; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
                            <p style="color: #6b7280; font-size: 12px; margin: 5px 0;">
                                Este email foi enviado através do formulário de contato do site EmiteMax
                            </p>
                            <p style="color: #9ca3af; font-size: 11px; margin: 5px 0;">
                                Data: ' . date('d/m/Y H:i:s') . '
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>';
    
    // Headers do email
    $headers = array(
        'From: EmiteMax Site <noreply@emitemax.com.br>',
        'Reply-To: ' . $email_clean,
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'X-Mailer: PHP/' . phpversion(),
        'X-Priority: 3'
    );
    
    // Tentar enviar email
    $mail_sent = @mail($to, $subject, $html_body, implode("\r\n", $headers));
    
    if ($mail_sent) {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Email enviado com sucesso!'
        ]);
    } else {
        // Se mail() falhar, registrar no log e retornar erro amigável
        error_log('Erro ao enviar email: Função mail() retornou false');
        
        throw new Exception('Não foi possível enviar o email. Por favor, tente novamente mais tarde ou entre em contato pelo WhatsApp: (17) 98810-5545');
    }
    
} catch (Exception $e) {
    http_response_code(500);
    
    // Log do erro
    error_log('Erro no send-email.php: ' . $e->getMessage());
    
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>

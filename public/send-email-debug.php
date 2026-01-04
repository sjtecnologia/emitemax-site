<?php
// ATIVAR EXIBIÇÃO DE ERROS PARA DEBUG
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Log de debug
$debug = [];
$debug['step'] = 1;
$debug['method'] = $_SERVER['REQUEST_METHOD'];

try {
    // CORS preflight
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        $debug['step'] = 'OPTIONS';
        echo json_encode($debug);
        exit();
    }
    
    $debug['step'] = 2;
    
    // Só POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        $debug['step'] = 'NOT_POST';
        echo json_encode($debug);
        exit();
    }
    
    $debug['step'] = 3;
    
    // Ler input
    $input = file_get_contents('php://input');
    $debug['input_length'] = strlen($input);
    $debug['step'] = 4;
    
    // Parse JSON
    $data = json_decode($input, true);
    $debug['json_error'] = json_last_error();
    $debug['json_error_msg'] = json_last_error_msg();
    $debug['step'] = 5;
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        $debug['error'] = 'JSON inválido';
        echo json_encode($debug);
        exit();
    }
    
    $debug['step'] = 6;
    $debug['data_keys'] = array_keys($data);
    
    // Extrair campos
    $nome = isset($data['nome']) ? trim($data['nome']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $telefone = isset($data['telefone']) ? trim($data['telefone']) : 'Não informado';
    $empresa = isset($data['empresa']) ? trim($data['empresa']) : 'Não informada';
    $mensagem = isset($data['mensagem']) ? trim($data['mensagem']) : '';
    
    $debug['step'] = 7;
    $debug['has_nome'] = !empty($nome);
    $debug['has_email'] = !empty($email);
    $debug['has_mensagem'] = !empty($mensagem);
    
    // Validar
    if (empty($nome) || empty($email) || empty($mensagem)) {
        $debug['error'] = 'Campos obrigatórios faltando';
        echo json_encode($debug);
        exit();
    }
    
    $debug['step'] = 8;
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $debug['error'] = 'Email inválido';
        echo json_encode($debug);
        exit();
    }
    
    $debug['step'] = 9;
    
    // Sanitizar
    $nome = htmlspecialchars($nome, ENT_QUOTES, 'UTF-8');
    $email_clean = filter_var($email, FILTER_SANITIZE_EMAIL);
    $telefone = htmlspecialchars($telefone, ENT_QUOTES, 'UTF-8');
    $empresa = htmlspecialchars($empresa, ENT_QUOTES, 'UTF-8');
    $mensagem_clean = htmlspecialchars($mensagem, ENT_QUOTES, 'UTF-8');
    
    $debug['step'] = 10;
    
    // Email config
    $to = 'contato@emitemax.com.br';
    $subject = 'Novo contato de ' . $nome . ' - Site EmiteMax';
    
    $debug['step'] = 11;
    $debug['to'] = $to;
    $debug['subject'] = $subject;
    
    // Body HTML
    $html_body = '<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body>
<h2>Novo Contato do Site EmiteMax</h2>
<p><strong>Nome:</strong> ' . $nome . '</p>
<p><strong>Email:</strong> ' . $email_clean . '</p>
<p><strong>Telefone:</strong> ' . $telefone . '</p>
<p><strong>Empresa:</strong> ' . $empresa . '</p>
<p><strong>Mensagem:</strong><br>' . nl2br($mensagem_clean) . '</p>
<p><small>Data: ' . date('d/m/Y H:i:s') . '</small></p>
</body>
</html>';
    
    $debug['step'] = 12;
    $debug['body_length'] = strlen($html_body);
    
    // Headers
    $headers = array(
        'From: EmiteMax Site <noreply@emitemax.com.br>',
        'Reply-To: ' . $email_clean,
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'X-Mailer: PHP/' . phpversion()
    );
    
    $debug['step'] = 13;
    $debug['headers_count'] = count($headers);
    
    // Tentar enviar
    $debug['step'] = 14;
    $mail_sent = @mail($to, $subject, $html_body, implode("\r\n", $headers));
    
    $debug['step'] = 15;
    $debug['mail_result'] = $mail_sent;
    
    if ($mail_sent) {
        echo json_encode([
            'success' => true,
            'message' => 'Email enviado com sucesso!',
            'debug' => $debug
        ]);
    } else {
        $debug['error'] = 'mail() retornou false';
        $debug['error_get_last_error'] = error_get_last();
        echo json_encode([
            'success' => false,
            'error' => 'Erro ao enviar email',
            'debug' => $debug
        ]);
    }
    
} catch (Throwable $e) {
    $debug['exception'] = [
        'message' => $e->getMessage(),
        'file' => $e->getFile(),
        'line' => $e->getLine(),
        'trace' => $e->getTraceAsString()
    ];
    
    echo json_encode([
        'success' => false,
        'error' => 'Exception: ' . $e->getMessage(),
        'debug' => $debug
    ]);
}
?>

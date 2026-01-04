<?php
header('Content-Type: application/json');

$info = array(
    'php_version' => phpversion(),
    'mail_function_exists' => function_exists('mail'),
    'json_encode_works' => function_exists('json_encode'),
    'server_software' => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
    'document_root' => $_SERVER['DOCUMENT_ROOT'] ?? 'Unknown',
    'script_filename' => __FILE__,
    'post_max_size' => ini_get('post_max_size'),
    'upload_max_filesize' => ini_get('upload_max_filesize'),
    'error_reporting' => error_reporting(),
    'display_errors' => ini_get('display_errors'),
    'date' => date('Y-m-d H:i:s')
);

echo json_encode($info, JSON_PRETTY_PRINT);
?>

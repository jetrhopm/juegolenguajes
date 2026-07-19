<?php
/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Conexión MySQL (PREPARADA para el final).
   El juego funciona sin esto; estos endpoints son opcionales.
   Configura credenciales con variables de entorno MAZMORRA_DB_*.
   ========================================================================= */

define('DB_HOST', getenv('MAZMORRA_DB_HOST') ?: '127.0.0.1');
define('DB_NAME', getenv('MAZMORRA_DB_NAME') ?: 'mazmorra');
define('DB_USER', getenv('MAZMORRA_DB_USER') ?: 'root');
define('DB_PASS', getenv('MAZMORRA_DB_PASS') ?: '');

function db() {
    static $pdo = null;
    if ($pdo === null) {
        $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    }
    return $pdo;
}

function json_out($data, $code = 200) {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

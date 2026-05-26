<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

// Configuración dinámica según el entorno
if ($_SERVER['HTTP_HOST'] === 'localhost') {
    // LOCAL (XAMPP)
    $host = '198.12.233.64';
    $db   = 'FerrePolla-Futbolera';
    $user = 'admin-ferrepolla-futbolera';
    $pass = 'fZaMjvBi2(dT)u].';
} else {
    // PRODUCCIÓN (cPanel)
    $host = 'localhost';
    $db   = 'FerrePolla-Futbolera';
    $user = 'admin-ferrepolla-futbolera';
    $pass = 'fZaMjvBi2(dT)u].';
}

$port = '3306';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset;port=$port";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
     $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
     echo json_encode(["error" => "Conexión fallida: " . $e->getMessage()]);
     exit;
}
?>

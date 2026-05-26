<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

// Manejo de peticiones OPTIONS (CORS preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

// Configuración de la base de datos
$host = '198.12.233.64';
$db   = 'babyshower_db';
$user = 'admin-babyshower_db'; // Cambia esto por tu usuario de DB
$pass = '3&SqJ029FkO3?R=-';     // Cambia esto por tu contraseña de DB
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ATTR_ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::ATTR_FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    echo json_encode(['error' => 'Connection failed: ' . $e->getMessage()]);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
$path = isset($_SERVER['PATH_INFO']) ? explode('/', trim($_SERVER['PATH_INFO'], '/')) : [];

// RUTAS
if ($method === 'GET' && empty($path)) {
    // Listar todos los regalos
    $stmt = $pdo->query("SELECT * FROM gifts ORDER BY createdAt DESC");
    echo json_encode($stmt->fetchAll());
} 

elseif ($method === 'POST' && count($path) === 1 && $path[0] === 'login') {
    // Login de administrador
    $data = json_decode(file_get_contents('php://input'), true);
    $username = $data['username'] ?? '';
    $password = $data['password'] ?? '';

    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? AND password = ?");
    $stmt->execute([$username, $password]);
    $user = $stmt->fetch();

    if ($user) {
        echo json_encode(['success' => true, 'message' => 'Login exitoso']);
    } else {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Credenciales incorrectas']);
    }
}

elseif ($method === 'POST' && empty($path)) {
    // Agregar un regalo (Admin)
    $name = $_POST['name'] ?? '';
    $imageUrl = '';

    if (isset($_FILES['image'])) {
        $targetDir = "../uploads/";
        if (!file_exists($targetDir)) mkdir($targetDir, 0777, true);
        
        $fileName = time() . '_' . basename($_FILES["image"]["name"]);
        $targetFilePath = $targetDir . $fileName;
        
        if (move_uploaded_file($_FILES["image"]["tmp_name"], $targetFilePath)) {
            // Generar URL completa para el frontend
            $protocol = isset($_SERVER['HTTPS']) ? 'https://' : 'http://';
            $imageUrl = $protocol . $_SERVER['HTTP_HOST'] . str_replace('index.php', '', $_SERVER['SCRIPT_NAME']) . 'uploads/' . $fileName;
        }
    }

    $stmt = $pdo->prepare("INSERT INTO gifts (name, imageUrl) VALUES (?, ?)");
    $stmt->execute([$name, $imageUrl]);
    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
}

elseif ($method === 'POST' && count($path) === 3 && $path[1] === 'reserve') {
    // Reservar un regalo: /api/gifts/{id}/reserve
    $giftId = $path[0];
    $data = json_decode(file_get_contents('php://input'), true);
    $userName = $data['userName'] ?? '';

    // Verificar si ya está reservado
    $check = $pdo->prepare("SELECT reservedBy FROM gifts WHERE id = ?");
    $check->execute([$giftId]);
    $gift = $check->fetch();

    if ($gift && $gift['reservedBy'] === null) {
        $stmt = $pdo->prepare("UPDATE gifts SET reservedBy = ?, reservedAt = NOW() WHERE id = ?");
        $stmt->execute([$userName, $giftId]);
        echo json_encode(['success' => true]);
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Regalo ya reservado o no existe']);
    }
}

elseif ($method === 'DELETE' && count($path) === 1) {
    // Eliminar regalo (Admin): /api/gifts/{id}
    $giftId = $path[0];
    $stmt = $pdo->prepare("DELETE FROM gifts WHERE id = ?");
    $stmt->execute([$giftId]);
    echo json_encode(['success' => true]);
}

else {
    http_response_code(404);
    echo json_encode(['error' => 'Ruta no encontrada']);
}

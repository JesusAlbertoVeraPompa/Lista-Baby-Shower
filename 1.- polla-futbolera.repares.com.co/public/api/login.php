<?php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->cedula)) {
    $stmt = $pdo->prepare("SELECT id, cedula, nombre, tipo, is_admin FROM clientes WHERE cedula = ?");
    $stmt->execute([$data->cedula]);
    $user = $stmt->fetch();

    if ($user) {
        echo json_encode([
            "success" => true,
            "user" => [
                "id" => $user['id'],
                "cedula" => $user['cedula'],
                "nombre" => $user['nombre'],
                "tipo" => $user['tipo'],
                "is_admin" => (bool)$user['is_admin']
            ]
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "Usuario no encontrado. Por favor, contacte a su Asesor o Líder de Área."]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Datos incompletos."]);
}
?>

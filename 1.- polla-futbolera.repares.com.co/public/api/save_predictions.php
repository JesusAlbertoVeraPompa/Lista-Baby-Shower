<?php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->cliente_id) && !empty($data->predictions)) {
    try {
        $pdo->beginTransaction();

        $stmt = $pdo->prepare("INSERT INTO predicciones (cliente_id, partido_id, prediccion) 
                               VALUES (?, ?, ?) 
                               ON DUPLICATE KEY UPDATE prediccion = VALUES(prediccion)");

        foreach ($data->predictions as $match_id => $pred) {
            $stmt->execute([$data->cliente_id, $match_id, $pred]);
        }

        $pdo->commit();
        echo json_encode(["success" => true, "message" => "Predicciones guardadas correctamente."]);
    } catch (Exception $e) {
        $pdo->rollBack();
        echo json_encode(["success" => false, "message" => "Error al guardar: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Datos incompletos."]);
}
?>

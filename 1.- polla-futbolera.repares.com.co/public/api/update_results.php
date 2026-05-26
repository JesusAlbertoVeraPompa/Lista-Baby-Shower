<?php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->results)) {
    try {
        $pdo->beginTransaction();

        $stmt = $pdo->prepare("UPDATE partidos SET resultado = ?, estado = 'finished' WHERE id = ?");

        foreach ($data->results as $match_id => $result) {
            if ($result) {
                $stmt->execute([$result, $match_id]);
            }
        }

        $pdo->commit();
        echo json_encode(["success" => true, "message" => "Resultados actualizados."]);
    } catch (Exception $e) {
        $pdo->rollBack();
        echo json_encode(["success" => false, "message" => "Error: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["success" => false, "message" => "No hay resultados para procesar."]);
}
?>

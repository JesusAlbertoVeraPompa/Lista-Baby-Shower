<?php
require_once 'config.php';

$cliente_id = isset($_GET['cliente_id']) ? $_GET['cliente_id'] : null;

// Obtener todos los partidos
$stmtMatches = $pdo->query("SELECT * FROM partidos ORDER BY fecha_partido ASC");
$matches = $stmtMatches->fetchAll();

// Obtener predicciones si hay cliente_id
$predictions = [];
if ($cliente_id) {
    $stmtPred = $pdo->prepare("SELECT partido_id, prediccion FROM predicciones WHERE cliente_id = ?");
    $stmtPred->execute([$cliente_id]);
    while ($row = $stmtPred->fetch()) {
        $predictions[$row['partido_id']] = $row['prediccion'];
    }
}

echo json_encode([
    "success" => true,
    "matches" => $matches,
    "predictions" => $predictions
]);
?>

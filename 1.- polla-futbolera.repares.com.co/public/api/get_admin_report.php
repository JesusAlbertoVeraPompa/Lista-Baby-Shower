<?php
// Habilitar reporte de errores para depuración
error_reporting(E_ALL);
ini_set('display_errors', 0); // No mostrar errores en el output para no romper el JSON

require_once 'config.php';

try {
    // Obtener todos los clientes que no son admin
    $stmtClientes = $pdo->query("SELECT id, cedula, nombre, tipo FROM clientes WHERE is_admin = 0");
    $clientes = $stmtClientes->fetchAll();

    // Obtener todos los partidos
    $stmtPartidos = $pdo->query("SELECT id, equipo_a, equipo_b, resultado FROM partidos");
    $partidosRaw = $stmtPartidos->fetchAll();
    $partidos = [];
    foreach ($partidosRaw as $p) {
        $partidos[$p['id']] = $p;
    }

    // Obtener todas las predicciones
    $stmtPred = $pdo->query("SELECT cliente_id, partido_id, prediccion FROM predicciones");
    $predicciones = $stmtPred->fetchAll();

    // Agrupar predicciones por cliente
    $predsPorCliente = [];
    foreach ($predicciones as $pr) {
        $predsPorCliente[$pr['cliente_id']][] = $pr;
    }

    // Agrupar reporte y calcular puntos
    $reporte = [];
    foreach ($clientes as $c) {
        $puntosTotal = 0;
        $id_cliente = $c['id'];
        
        // Si el cliente tiene predicciones, calcular puntos
        if (isset($predsPorCliente[$id_cliente])) {
            foreach ($predsPorCliente[$id_cliente] as $pr) {
                if (isset($partidos[$pr['partido_id']])) {
                    $partido = $partidos[$pr['partido_id']];
                    if ($partido['resultado'] && $partido['resultado'] == $pr['prediccion']) {
                        $puntosTotal += 10;
                    }
                }
            }
        }
        
        $reporte[] = [
            'cedula' => $c['cedula'],
            'nombre' => $c['nombre'],
            'tipo' => $c['tipo'],
            'puntos_total' => $puntosTotal
        ];
    }

    echo json_encode([
        "success" => true,
        "reporte" => $reporte
    ]);

} catch (Exception $e) {
    echo json_encode([
        "success" => false, 
        "message" => "Error en el servidor: " . $e->getMessage()
    ]);
}
?>

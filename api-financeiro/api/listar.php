<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

include 'db.php';

$usuario = $_GET["usuario"];

$sql = "SELECT * FROM transacoes WHERE usuario_id='$usuario'";
$result = $conn->query($sql);

$transacoes = [];

while ($row = $result->fetch_assoc()){
    $transacoes[] = $row;
}

echo json_encode($transacoes);

?>

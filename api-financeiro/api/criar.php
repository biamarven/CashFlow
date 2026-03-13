<?php

include 'db.php';

$usuario = $_GET["usuario"];

$tipo = $_GET['tipo'];
$valor = $_GET['valor'];
$categoria = $_GET['categoria'];
$descricao = $_GET['descricao'];
$data = date("Y-m-d");

$sql = "INSERT INTO transacoes (tipo, valor, categoria, descricao, data, usuario_id)
VALUES ('$tipo', '$valor', '$categoria', '$descricao', '$data', '$usuario')";

if ($conn->query($sql) === TRUE) {
   echo "Transação criada com sucesso";
} else {
   echo "Erro: " . $conn->error;
}

?>

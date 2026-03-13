<?php

include 'db.php';

$id = $_GET['id'];

$tipo = "entrada";
$valor = 200;
$categoria = "freelance";
$descricao = "site feito";
$data = "2026-03-06";

$sql = "UPDATE transacoes 
SET tipo='$tipo', valor='$valor', categoria='$categoria', descricao='$descricao', data='$data'
WHERE id=$id";

if ($conn->query($sql) === TRUE) {
   echo "Transação atualizada com sucesso";
} else {
    echo "Erro: " . $conn->error;
}

?>

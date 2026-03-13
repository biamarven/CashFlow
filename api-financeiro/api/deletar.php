<?php

include 'db.php';

$id = $_GET['id'];

$sql = "DELETE FROM transacoes WHERE id=$id";

if($conn->query($sql) === TRUE) {
    echo "Transação deletada";
} else {
    echo "Erro: " . $conn->error;
}

?>
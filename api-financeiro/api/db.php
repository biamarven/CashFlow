<?php

$host = "localhost";
$user = "root";
$password = "";
$db = "controle_financeiro";

$conn = new mysqli($host, $user, $password, $db);

if ($conn->connect_error) {
    die("Erro de conexão: " . $conn->connect_error);
}

?>

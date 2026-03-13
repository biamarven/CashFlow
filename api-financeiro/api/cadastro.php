<?php

include "db.php";

$nome = $_GET["nome"];
$email = $_GET["email"];
$senha = $_GET["senha"];

$senhaHash = password_hash($senha, PASSWORD_DEFAULT);

$sql = "INSERT INTO usuarios (nome,email,senha)
VALUES ('$nome','$email','$senhaHash')";

$conn->query($sql);

echo "ok";

?>
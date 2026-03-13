<?php

include "db.php";

$email = $_GET["email"];
$senha = $_GET["senha"];

$sql = "SELECT * FROM usuarios WHERE email='$email'";

$result = $conn->query($sql);

if($result->num_rows > 0){

$usuario = $result->fetch_assoc();

if(password_verify($senha,$usuario["senha"])){

echo json_encode([
"logado"=>true,
"id"=>$usuario["id"]
]);

}else{

echo json_encode([
"logado"=>false
]);

}

}else{

echo json_encode([
"logado"=>false
]);

}

?>
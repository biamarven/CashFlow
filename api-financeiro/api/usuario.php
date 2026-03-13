<?php

include "db.php";

$id = $_GET["id"];

$sql = "SELECT nome FROM usuarios WHERE id='$id'";

$result = $conn->query($sql);

if($result->num_rows > 0){

$usuario = $result->fetch_assoc();

echo json_encode($usuario);

}

?>
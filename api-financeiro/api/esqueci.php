<?php

include "db.php";

$email = $_GET["email"];

$token = bin2hex(random_bytes(16));

$sql = "UPDATE usuarios SET token='$token' WHERE email='$email'";
$conn->query($sql);

echo "ok";

?>
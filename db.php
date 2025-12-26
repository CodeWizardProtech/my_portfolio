<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "blog";
$port = 3316;

$conn = new mysqli($host, $user, $pass, $dbname, $port);
if ($conn->connect_error) {
    die("Erro na conexão: " . $conn->connect_error);
}
$conn->set_charset("utf8mb4");

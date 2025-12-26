<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "blog";
$port = 3316;

$conn = new mysqli($host, $user, $pass, $dbname, $port);
if ($conn->connect_error) {
    header("Content-Type: application/json; charset=utf-8");
    echo json_encode(["error" => "Erro na conexão: " . $conn->connect_error]);
    exit;
}
$conn->set_charset("utf8mb4");
?>
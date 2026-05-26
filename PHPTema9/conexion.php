<?php
$host = 'localhost:3306';
$usuario = 'root';
$contraseña = '';
$nombre_base_datos = 'ciudades';
$conn = new mysqli($host, $usuario, $contraseña, $nombre_base_datos);

if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}
?>
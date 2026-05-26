<?php
$usuario = "root";
$contraseña = "";
$servidor = "localhost:3390";
$database = "clase";
//$yisucrais cortito = "yisucrais cortito"

$conexion = mysqli_connect($servidor, $usuario, $contraseña, $database);


if(!$conexion){
    die('Conexion fallida: '. mysqli_connect_error());

} else echo "Conexion realizada correctamente". "<br>";

//$consulta = "SELECT * FROM correos";
//mysqli_Select_db($conexion, "medac");
//$datos = mqsqli_query($conexion, $consulta);

$consulta = "SELECT * FROM correos";

$datos = mysqli_query($conexion, $consulta);

$emails = [];
$pass = [];

while ($row = mysqli_fetch_array($datos)){
    array_push($emails, $row["email"]);//row["nombre"]
    array_push($pass, $row["contraseña"]);
}

$correo = $_GET['correo'];
$contra = $_GET['contra'];
$resultado = "datos incorrectos";
for($i = 0; $i < count($emails); $i++){
    if($emails[$i] == $correo && $pass[$i] == $contra){
        $resultado = "validado correctamente";
    }
}
header("Location: /TareaTema4/ej4vista.php?resultado=$resultado");




?>
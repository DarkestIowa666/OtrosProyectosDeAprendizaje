<?php
// Obtener los datos del formulario
$numeros = $_GET['numero'];


if($numeros == 0){
    $resultado = "no has introducido una acantidad válida";
}
elseif(empty($numeros) && $numeros != 0){
    $numeros = 10;
}
elseif(!is_numeric($numeros)){
    $resultado = "no has introducido una cantidad válida";
}
else{
    $numeros = (float) $numeros;
    if(fmod($numeros, 1) != 0 || $numeros<0){
        $resultado = "no has introducido una cantidad válida";
    }
    else{
        $resultado = "";
    }
}
if($resultado == ""){
    $arrsolucion = [];
    if($numeros >= 1){
        array_push($arrsolucion, 0);
    }
    if($numeros >= 2){
        array_push($arrsolucion, 1);
    }
    for($i = 2; $i < $numeros; $i++){
        $suma = $arrsolucion[count($arrsolucion)-1] + $arrsolucion[count($arrsolucion)-2];
        array_push($arrsolucion, $suma);
    }

    $resultado = join(", ", $arrsolucion);
}
header("Location: /TareaTema4/ej3vista.php?resultado=$resultado");

?>
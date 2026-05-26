<?php
// Obtener los datos del formulario
$numero = $_GET['numero'];

if(!is_numeric($numero) || $numero<2 ){
    $resultado = "El número no es primo";
}
else{
    $esprimo = true;
    for($i=2; $i<$numero; $i++){
        if($numero%$i == 0){
            $esprimo = false;
            
        }
    }
    if($esprimo == false){
        $resultado = "El número no es primo";
    }
    else{
        $resultado = "El número es primo";
    }
}
header("Location: /TareaTema4/ej1vista.php?resultado=$resultado");


/*
echo date("d-m-Y H:i:s", 203470253);

*/
?>


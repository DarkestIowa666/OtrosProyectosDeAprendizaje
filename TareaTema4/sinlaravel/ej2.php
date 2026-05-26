<?php

    $numero = $_GET['numero'];
    if(!is_numeric($numero) || $numero == 0){
        $resultado = 'El año no es bisiesto';
    }
    elseif(($numero%4 == 0 && $numero%100 != 0 ) || $numero%400 == 0){
        $resultado = 'El año es bisiesto';
    }
    else{
    $resultado = 'El año no es bisiesto';
    }
    header("Location: /TareaTema4/ej2vista.php?resultado=$resultado");
?>
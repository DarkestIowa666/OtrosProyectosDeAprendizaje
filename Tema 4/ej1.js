let tareas = {
    "DWEC": ["Hacer tarea tema 4", "Preparar prueba práctica viernes"],
    "DWES": ["Ponerme al día con Laravel", "Preparar prueba práctica Jueves"],
    "EMPLEO": ["Tener actualizado linkedin"],
    "PERSONAL": ["Sacarme certificado digital"]
}
let accion = "";
let otravez;

while(accion != "SALIR"){

accion = prompt("Usa 'LISTAR', 'AGREGAR' o 'BORRAR' para armar tu lista de tareas. usa 'SALIR' para cerrar el programa");

switch(accion){
    case "LISTAR":
        Listar(tareas)
        break;
    case "AGREGAR":

        otravez = "SI";
        while(otravez != "NO"){
            if(otravez == "SI"){
                tareas = Agregar(tareas)
            }
            else{
                alert("No te he entendido")
            }
            otravez = prompt("¿Deseas agregar otra tarea?")
        }

        break;
    case "BORRAR":

        otravez = "SI";
        while(otravez != "NO"){
            if(otravez == "SI"){
                tareas = Borrar(tareas)
            }
            else{
                alert("No te he entendido")
            }
            otravez = prompt("¿Deseas borrar otra tarea?")
        }

        break;
    case "SALIR":
        alert("Cerrando el programa...")
        break;
    default:
        alert("No te he entendido")
}
}

// forEach() is a method on JavaScript arrays, not objects. To iterate over an object, you must turn it into an array using 
//Object.entries(), Object.keys(), or Object.values(). After that, you can then use forEach() to iterate through 
//the keys, values, or entries:
//https://masteringjs.io/tutorials/fundamentals/foreach-key-value

function Borrar(tareas){
    mostrarCategorias(tareas, "Borrar")
    let categoria = prompt("Escribe el nombre de la categoría sobre la que quieras borrar una tarea");
    mostrarTareasCategoriaConId(tareas, categoria)
    let indice = prompt("Escribe el indice de la tarea a borrar")
    // COMANDO ANTIGUO let indice = tareas[categoria]?.indexOf(tarea); //devolverá -1 si no existe
    if (indice >= 0) {
        tareas[categoria].splice(indice, 1);
        alert(`Tarea borrada con éxito`);
    } else {
        alert(`La tarea no existe en la categoría ${categoria}`);
    }
    return tareas;
}

function mostrarTareasCategoriaConId(tareas, categoria){
    let listatareas = "";
    tareas[categoria].forEach((valor, indice) => {
        listatareas += `${indice} - ${valor}
`
    })
    alert(listatareas);
}
//Servía para mostrar las tareas de una categoría, pero mejor creamos una nueva función que funcione con los indices
function mostrarTareasCategoria(tareas, categoria){
    let lista = tareas[categoria]?.slice() //slice sin parámetros crea una copia idéntica del array en cuestión. Con ? verificamos
    let listastr = lista.join(', ')
    alert(`Las tareas para esa categoría son ${listastr}`)
}


function mostrarCategorias(tareas, accion){
    let cat = Object.keys(tareas) //Con Object.keys(tareas) se obtiene un arreglo de las keys, lo que elimina 
                                    //la necesidad de usar un foreach en este caso
    catstring = cat.join(`
        -`)
    alert(`Las categorías son 
        -${catstring}
Escribe el nombre de una categoría para ${accion} una tarea en ella`);
}

function Agregar(tareas){
    mostrarCategorias(tareas, "agregar")
    let categoria = prompt("Escribe el nombre de la categoría sobre la que quieras añadir una tarea");
    let tarea = prompt("Escribe el nombre de la tarea a añadir");
    //tareas[categoria]?.push(tarea); Sería una opción pero queremos obtener confirmación de si se ha hecho
    if(tareas[categoria]){
        tareas[categoria].push(tarea)
        alert(`La tarea ${tarea} se ha añadido en la categoría ${categoria} exitosamente`)
    }
    else{
        alert(`La tarea ${tarea} no se ha podido añadir ya que la categoría ${categoria} no existe o ha habido otro error`)
    }
    return tareas;
}

function Listar(tareas){
    let cat = []
    let cadena = "";
    Object.entries(tareas).forEach(categoria => {
        let [nombre, listado] = categoria; //Destructuring!!
        let listadostr = listado.join(`
        -`)
        cadena += `Para la categoría ${nombre} las tareas son: 
        -${listadostr}
`
    });
    alert(cadena);
}
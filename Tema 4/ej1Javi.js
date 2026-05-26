let listatareas = [
    {
        categoria: 'DWEC',
        tareas: [
            
        ]
    },
    {
        categoria: 'DWES',
        tareas: [
            
        ]
    },
    {
        categoria: 'EMPLEO',
        tareas: [
            'Actualizar Linkedin'
        ]
    },
    {
        categoria: 'PERSONAL',
        tareas: [
            'Sacarme el certificado digital'
        ]
    }
]

let mostrarCategorias = () => {
    listatareas.forEach(element => {
        console.log(element.categoria)
    })
}

let mostrarListaTareas = () => {

    listatareas.forEach(element => {
        console.log(element.categoria)
    
        if(element.tareas){
            element.tareas.forEach(tarea => {
                console.log(tarea)
            })
        }
        
    });
}

let opcionPrincipal = 0
let opcionCategoria = 0
let encontrado = []

do{
    opcionPrincipal = prompt("Introduzca la opción deseada")

    switch(opcionPrincipal){
        case "1":
            mostrarCategorias()
            opcionCategoria = prompt('Elige una categoría')
            let tarea = prompt('Ingrese la nueva tarea')
            listatareas.forEach(element => {
                if(element.categoria == opcionCategoria){
                    element.tareas.push(tarea)
                }
            })
            /*let encontrado = listatareas.find(elemento => elemento.categoria==opcionCategoria)
            encontrado.tareas.push(tarea)*/
            console.log('Tarea insertada correctamente')


            break;
        case "2":
            mostrarCategorias()
            opcionCategoria = prompt('Elige una categoría')

            listatareas.forEach(element => {
                if(element.categoria == opcionCategoria){
                    element.tareas.forEach((tarea, i) => {
                        console.log(i + '-' + tarea)
                    })
                    // Arriba sse hace foreach con valor e indice, abajo con indice y valor.
                    /*for (const element of key=>value) {
                        
                    }*/
                    opcionTarea =  prompt('Seleccione la tarea a borrar')
                    element.tareas.splice(opcionTarea,1)

                }
            })

            
            break;
        case "3":
            mostrarListaTareas();
            break;
        case "4":
            break;
        default:
            console.log("Ha introducido una opción inccorrecta")
    }
    if(opcionPrincipal == 3){
        
    }
    

} while(opcionPrincipal != '4')




/*
const getRandomInt = max => Math.floor(Math.random() * max-1)
function getRandomInt2(max){
    Math.floor(Math.random() * max-1)
}
getRandomInt(2)
*/
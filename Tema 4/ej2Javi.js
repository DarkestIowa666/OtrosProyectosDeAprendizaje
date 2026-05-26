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
document.addEventListener('DOMContentLoaded', () => {
    
    mostrarListaTareas(listatareas);
    rellenarCategorias(listatareas);
})

const btnAnyadir = document.querySelector('#btnanyadir');
btnAnyadir.addEventListener('click', () => {
    const tarea = document.querySelector('#tarea')
    const cat = document.querySelector('#categorias')
    const catSeleccionada = cat.options[cat.options.selectedIndex].textContent
    listatareas.forEach(element => {
        if(element.categoria == catSeleccionada){
            element.tareas.push(tarea.value)
        }
    });

    alert('La tarea se ha añadido correctamente')

    let listado = document.querySelector('#listaTareas')
    listado.innerHTML=''
    mostrarListaTareas(listatareas)
})

/*document.addEventListener('', () => {

})*/


const rellenarCategorias = (lista) => {

    const categorias = document.querySelector('#categorias')

    lista.forEach((element, i) => {
        let nodo = document.createElement('option')
        nodo.textContent = element.categoria
        nodo.value=i
        categorias.appendChild(nodo)
        
    });
}

let mostrarCategorias = () => {
    listatareas.forEach(element => {
        console.log(element.categoria)
    })
}

let mostrarListaTareas = (lista) => {

    let listado = document.querySelector('#listaTareas')
    
    lista.forEach(element => {
        let nodo = document.createElement('p')
        nodo.textContent = element.categoria
        listado.appendChild(nodo)

    if(element.tareas){
        element.tareas.forEach(tarea=> {
            let nodo = document.createElement('p')
            nodo.textContent=tarea
            listado.appendChild(nodo)
        })
    }
    })
}


let opcionPrincipal = 0
let opcionCategoria = 0
let encontrado = []

/*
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
/*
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

                    opcionTarea =  prompt('Seleccione la tarea a borrar')
                    element.tareas.slice(opcionTarea,1)
                }
            })

            
            break;
        case "3":
            listatareas.forEach(element => {
                console.log(element.categoria)
            
                if(element.tareas){
                    element.tareas.forEach(tarea => {
                        console.log(tarea)
                    })
                }
                
            });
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
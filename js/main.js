//  Introduccion //

const nombre = prompt("Cual es tu nombre?");
const apellido = prompt("Cual es tu apellido?");
let tareas = ["Lavar el auto","Cocinar","Alimentar a Rocky","Hacer la compra semanal","Revisar pendientes de CoderHouse"]

////

function saludarAlUsuario(){
    alert("Bienvenido/a " + nombre + " " + apellido + " al VISUALIZADOR DE TAREAS.")
}

////

function mostrarListaDeTareas(){
    if (tareas.length > 0){
        let mensaje = "Tus tareas actuales son:\n";
        let contador = 1;
        for (const tarea of tareas) {
            mensaje += contador + " - " + tarea + "\n";
            contador++;
        }
        alert(mensaje);
    } else {
        alert("La lista esta vacia :( ");
    }
}

////

function mostrarMenuInteractivo(){

    let menu = true

    while (menu) {
        let opcion = prompt(
            "¿Qué operación deseas realizar sobre tus tareas?\n\n" +
            "1 - Agregar tarea al final (push)\n" +
            "2 - Agregar tarea al principio (unshift)\n" +
            "3 - Eliminar la última tarea (pop)\n" +
            "4 - Buscar una tarea por nombre (includes e indexOf)\n" +
            "5 - Modificar una tarea por su índice (splice)\n" +
            "6 - Ver lista completa de tareas\n" +
            "7 - Salir"
        );

        switch(opcion){
            case "1":
                let agregarTareaAlFinal = prompt("Que tarea deseas agregar al final?");
                if (agregarTareaAlFinal !== ""){
                    tareas.push(agregarTareaAlFinal);
                    alert("Se agrego la tarea --> " + agregarTareaAlFinal + " <-- al final, de manera correcta !!");
                }
                else {
                    alert("la tarea al ser vacia, no es valida, por lo cual no se agrego. Ingrese una tarea valida");
                }
                break;
            case "2":
                let agregarTareaAlInicio = prompt("Que tarea deseas agregar al inicio?");
                if (agregarTareaAlInicio !== ""){
                    tareas.unshift(agregarTareaAlInicio);
                    alert("Se agrego al principio la tarea --> " + agregarTareaAlInicio + "<-- de manera correcta !!");
                }
                else {
                    alert("la tarea al ser vacia, no es valida, por lo cual no se agrego. Ingrese una tarea valida");
                }
                break;
            case "3":
                if (tareas.length > 0){
                    let eliminarLaUltimaTarea = tareas.pop()
                    alert("Se elimino la ultima tarea --> " + eliminarLaUltimaTarea)
                }
                else{
                    alert("La lista de tareas se encuentra vacia, para eliminar primero debe contener algo !!")
                }
                break;
            case "4":
                if (tareas.length > 0){
                    let tareaBuscada = prompt("Ingresa el nombre exacto de la tarea que deseas buscar:");
                    if (tareaBuscada) {
                        tareaBuscada = tareaBuscada.trim();
                        if (tareas.includes(tareaBuscada)) {
                            let posicion = tareas.indexOf(tareaBuscada);
                            alert("La tarea --> '" + tareaBuscada + " <-- ' existe en la lista y se encuentra en la posición / indice: " + posicion + " (Lugar en lista: " + (posicion + 1) + ").");
                        } else {
                            alert("La tarea --> '" + tareaBuscada + "' <-- NO se encuentra en la lista.");
                        }
                    }
                }
                else{
                    alert("La lista de tareas esta vacia, por lo cual no hay nada que buscar")
                }
                break;
            case "5":
            if (tareas.length > 0){
                    mostrarListaDeTareas(tareas);
                    let indiceIngresado = parseInt(prompt("Ingresa el número de posición que deseas reemplazar (empezando desde 1):"));
                    let indiceReal = indiceIngresado - 1; // esto se usa para normalizar al sistema de indices.
                    if (!isNaN(indiceIngresado) && indiceReal >= 0 && indiceReal < tareas.length) {
                        let reemplazo = prompt("Ingresa la nueva tarea para reemplazar a --> '" + tareas[indiceReal] + "':");
                        if (reemplazo && reemplazo.trim() !== "") {
                            tareas.splice(indiceReal, 1, reemplazo.trim());
                            alert("Tarea modificada con exito.");
                        } else {
                            alert("El valor de reemplazo no es valido.");
                        }
                    } else{
                        alert("El numero de posición ingresado no es valido.");
                    }
            }
            else{
                alert("La lista de tareas esta vacia, por lo cual no hay nada que modificar.")
            }
                break;
            case "6":
                mostrarListaDeTareas(tareas);
                break;
            case "7":
                alert("¡Gracias por utilizar el --> VISUALIZADOR DE TAREAS <-- ! Que tengas un lindo dia.");
                menu = false;
                break;
            default:
                alert("La opcion no es valida. Ingresa un numero del 1 al 7.");
                break;
        }
    }
}
////

function programaInicial(){
    saludarAlUsuario()
    mostrarListaDeTareas()
    mostrarMenuInteractivo()
}

////

programaInicial()
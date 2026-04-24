window.onload = iniciar;

class Tarea  {
    constructor(ID, Nombre, Estado){
        this.ID = ID;
        this.Nombre = Nombre;
        this.Estado = Estado;
    }
}

function iniciar() {

    // CONTENEDOR PADRE (DIV - LISTA TAREAS)
    const padre = document.getElementById("lista-tareas");

    // BOTON AGREGAR TAREA
    let botonAgregarTraea = document.getElementById("btnAgregarTarea");
    botonAgregarTraea.addEventListener("click", RecibirTarea);

    // FUNCION CUANDO EL CHECK CHEKEA
    padre.addEventListener("change", function(e) {
        if (e.target.matches("input[type='checkbox']")) {   
            let tareas = ObtenerTareas();         
            let tarea = TareaChequeada(e.target);            
            for (let i = 0; i < tareas.length; i++){                
                if (tarea.ID === tareas[i].ID) {
                    tareas[i] = tarea;
                    break;
                }
            }   
            GuardarTareas(tareas); 
            MostrarTareas(null);
        }
    })

    // BOTON ELIMINAR UNA UNICA TAREA
    padre.addEventListener("click", function(e) {
        if(e.target.matches("button")){
            let tareas = ObtenerTareas();
            tareas = EliminarTarea(e.target);  
            
            GuardarTareas(tareas);
            MostrarTareas(null);
        }        
    })

    // BOTON FILTRAR TODAS LAS TAREAS 
    let botonFiltrarTodas = document.getElementById("btnFiltrarTodas");
    botonFiltrarTodas.addEventListener("click", t => {
        MostrarTareas(null);
    });

    // BOTON FILTRAR TAREAS PENDIENTES
    let botonFiltrarPendientes = document.getElementById("btnFiltrarPendientes");
    botonFiltrarPendientes.addEventListener("click", FiltrarTareasPendientes)

    // BOTON FILTRAR TAREAS COMPLETADAS
    let botonFiltrarCompletadas = document.getElementById("btnFiltrarCompletadas");
    botonFiltrarCompletadas.addEventListener("click", FiltrarTareasCompletadas)

    // BOTON ELIMINAR TODAS LAS TAREAS
    let botonEliminarTareas = document.getElementById("btnEliminarTareas");
    botonEliminarTareas.addEventListener("click", EliminarTareas);
    
    MostrarTareas(null);
}

function RecibirTarea()
{
    let NombreTarea = document.getElementById("txtTarea").value;

    let tareas = ObtenerTareas();

    let tarea = new Tarea(AsignarID(tareas), NombreTarea, false);
    tareas.push(tarea);

    GuardarTareas(tareas);
    
    MostrarTareas(null);
}

function AsignarID(tareas){
    let ID = 0;
    if (tareas.length === 0){
        return ID;
    }
    else {
        for(let i = 0; i < tareas.length; i++) {
            if (tareas[i].ID > ID){
                ID = tareas[i].ID;
            }    
        }
        return ID + 1;
    }
}

function MostrarTareas(tareasFiltradas){
    const padre = document.getElementById("lista-tareas");
    padre.innerHTML = "";
    
    if (tareasFiltradas !== null){
        for (let tareaFiltrada of tareasFiltradas){
            createItemInList(tareaFiltrada);
        }
    }
    else {
        let tareas = ObtenerTareas();
        for (let i = 0; i < tareas.length; i++) {
            let tarea = tareas[i];
            createItemInList(tarea);
        }  
    }   
}

function GuardarTareas(tareas) {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function ObtenerTareas(){
    let storage = localStorage.getItem("tareas");

    if (!storage) return [];

    try {
        return JSON.parse(storage);
    }
    catch (error){
        console.error("Error parseando localStorage:", error);
        return [];
    }     
}

function ObtenerTareaPorID(id){
    let tareas = ObtenerTareas();

    for (let i = 0; i < tareas.length; i++){
        if (id === tareas[i].ID){
            return tareas[i];
        }
    }
}

function EliminarTarea(botonEliminar){
    let tareas = ObtenerTareas();

    let contenedor = botonEliminar.closest(".contenedor-items-tareas");
    let idTarea = parseInt(contenedor.dataset.id);
    let tarea = ObtenerTareaPorID(idTarea);
    for (let i = 0; i < tareas.length; i++){
        if (tarea.ID === tareas[i].ID){
            tareas.splice(i, 1);
            break;
        }
    }
    return tareas;
}

function EliminarTareas() {
    localStorage.clear();
    MostrarTareas(null);
}

function createItemInList(tarea){
    /*
    <div class="contenedor-items-tareas">
        <span>TAREA</span>
        <input type="checkbox">
        <p class="tarea-usuario" id="parrafoTarea"></p>
        <button type="button" >Eliminar</button>  
    </div>
    */

    // CONTENEDOR PADRE DE LA PAGINA
    const padre = document.getElementById("lista-tareas");
    // CONTENEDOR DE LOS ELEMENTOS VISIBLES (DIV)
    const contenedor = document.createElement("div");
    contenedor.classList.add("contenedor-items-tareas");
    contenedor.dataset.id = tarea.ID;
    padre.appendChild(contenedor);

    // ELEMENTO SPAN (TAREA)
    const span = document.createElement("span");
    contenedor.appendChild(span);
    span.innerHTML = tarea.Nombre;

    // ELEMENTO CHECKBOX 
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    checkbox.classList.add("checkboxTarea");
    if (tarea.Estado === true){
        checkbox.checked = true;
    }  
    contenedor.appendChild(checkbox); 

    // ELEMENTO PARRAFO 
    const parrafo = document.createElement("p");
    if (tarea.Estado === false && !checkbox.checked) {
        parrafo.innerHTML = "PENDIENTE";
        parrafo.classList.add("tarea-usuario-pendiente");
    }
    else {
        parrafo.innerHTML = "COMPLETA";
        parrafo.classList.add("tarea-usuario-completada");
    }
    contenedor.appendChild(parrafo);

    // ELEMENTO BOTON ELIMINAR 
    const botonEliminar = document.createElement("button");
    botonEliminar.setAttribute("type", "button");
    botonEliminar.classList.add("btnEliminarTarea");
    botonEliminar.innerHTML = "Eliminar";   
    contenedor.appendChild(botonEliminar);
}

function TareaChequeada(checkbox) {
    let contenedor = checkbox.closest(".contenedor-items-tareas");
    let idTarea = parseInt(contenedor.dataset.id);
    let tarea = ObtenerTareaPorID(idTarea);

    if (checkbox.checked){
        tarea.Estado = true;
    } else {
        tarea.Estado = false;
    }   
    return tarea;
}

function FiltrarTareasPendientes(){
    let tareas = ObtenerTareas();
    
    let tareasPendientes = tareas.filter((t) => t.Estado === false)
    MostrarTareas(tareasPendientes);
}

function FiltrarTareasCompletadas(){
    let tareas = ObtenerTareas();
    
    let tareasPendientes = tareas.filter((t) => t.Estado === true)
    MostrarTareas(tareasPendientes);
}

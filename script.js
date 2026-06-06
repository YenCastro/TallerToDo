let contadorTotal = 0;
let contadorCompletadas = 0;

// Referencias elementos del HTML
const InputTarea = document.getElementById("InputTarea");
const categoriaSeleccionada = document.getElementById("CategoriaTarea");
const agregarCategoria = document.getElementById("InputOtraCategoria"); // Corregido el nombre
const botonAgregar = document.getElementById("botonAgregar");
const listContainer = document.getElementById("listaTareas");
const mensajeError = document.getElementById("mensajeError");
const spanTotales = document.getElementById("tareasTotales");
const spanCompletas = document.getElementById("tareasCompletas");

// Usamos addEventListener
categoriaSeleccionada.addEventListener("change", function () {
    if (categoriaSeleccionada.value === "Otra") {
        agregarCategoria.style.display = "inline-block";
    } else {
        agregarCategoria.style.display = "none";
    }
});

botonAgregar.addEventListener("click", addTask);

// Esta función se activa al hacer clic en el botón "Agregar"
function addTask() {
    const texto = InputTarea.value.trim();
    let categoria = categoriaSeleccionada.value;

    // Condicional otra
    if (categoria === "Otra") {
        categoria = "⭐ " + agregarCategoria.value.trim();
    }

    // 1. Validación: que no esté vacío
    if (texto === "") {
        mensajeError.style.display = "block";
        mensajeError.innerText = "Por favor, escribe una tarea";
        console.log("Validación: El campo está vacío"); // Console.log 1
        return;
    }
    mensajeError.style.display = "none";
    mensajeError.innerText = ""; // Limpiamos el error si todo está bien

    // Crear el elemento de la lista (li)
    const li = document.createElement("li");
    li.classList.add("task-item");

    // Agreagamos la estrcutura interna
    li.innerHTML = `
        <div class="tarea-contenido">
            <small>${categoria}</small>
            <p>${texto}</p>
        </div>
        <div class="tarea-acciones">
            <button class="botonCompletar" title="Completar">✔</button>
            <button class="botonUrgente" title="Urgente">!</button>
            <button class="botonBorrar" title="Eliminar">X</button>
        </div>
    `;

    // 3. Agregar la tarea a la lista
    listContainer.appendChild(li);
    console.log("Nueva tarea agregada: " + texto);

    // Limpiar el input y actualizar contador de pendientes
    InputTarea.value = "";
    agregarCategoria.value = "";
    agregarCategoria.style.display = "none";
    categoriaSeleccionada.value = "🎮 Hobbies";


    // Botones de la lista, los declaramos como const
    const botonCompletar = li.querySelector(".botonCompletar");
    const botonUrgente = li.querySelector(".botonUrgente");
    const botonBorrar = li.querySelector(".botonBorrar");

    // Botón Marcar como hecha
    botonCompletar.onclick = function () {
        li.classList.toggle("completed");
        actualizarContadores();
        console.log("Estado de tarea actualizado");
    };

    // Botón Marcar como urgente
    botonUrgente.onclick = function () {
        li.classList.toggle("urgent");
    };

    // Botón Eliminar con confirmación (Requisito del taller)
    botonBorrar.onclick = function () {
        if (confirm("¿Seguro que quieres eliminar esta tarea?")) {
            li.remove();
            actualizarContadores();
            console.log("Tarea eliminada por el usuario"); // Console.log 3
        }
    };

    actualizarContadores();
}


// Función para contar y actualizar los números en pantalla
function actualizarContadores() {
    // Actualizamos las variables numéricas
    contadorTotal = listContainer.querySelectorAll("li").length;
    contadorCompletadas = listContainer.querySelectorAll(".completed").length;
    spanTotales.innerText = contadorTotal;
    spanCompletas.innerText = contadorCompletadas;
}

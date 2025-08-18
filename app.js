
/* let tareas = []; */

const formulario = document.getElementById('formulario');
const inputTarea = document.getElementById('tarea');
const selectCategoria = document.getElementById('categoria');
const listaContainer = document.getElementById('lista-tareas');
const btnBorrarTodo = document.getElementById('borrar-todo');
const botonesFiltro = document.querySelectorAll('.btn-filtro');

// ---- INICIALIZACIÓN DE LA APP ----
document.addEventListener('DOMContentLoaded', function () {
    cargarTareasLocal();
    cargarTareasSession();
    mostrarTareas();
    formulario.addEventListener('submit', agregarTarea);
    btnBorrarTodo.addEventListener('click', borrarTodas);
    botonesFiltro.forEach(btn => {
        btn.addEventListener('click', () => filtrarPorCategoria(btn.dataset.categoria));
    });
});

// ---- AGREGAR TAREA ----
function agregarTarea(event) {
    event.preventDefault();
    const texto = inputTarea.value.trim();
    const categoria = selectCategoria.value;
    if (!texto) {
        alert('Por favor, escribí una tarea');
        return;
    }
    const nuevaTarea = {
        id: Date.now(),
        texto: texto,
        categoria: categoria
    };
    tareas.push(nuevaTarea);
    guardarTareasLocal();
    guardarTareasSession();
    mostrarTareas();
    formulario.reset();
}

// ---- MOSTRAR TAREAS ----
function mostrarTareas() {
    const params = new URLSearchParams(window.location.search);
    const categoriaFiltrada = params.get("categoria");
    let tareasFiltradas = tareas;
    if (categoriaFiltrada) {
        tareasFiltradas = tareas.filter(t => t.categoria === categoriaFiltrada);
        console.log(` Filtrando por: ${categoriaFiltrada}`);
    }

    const infoFiltro = categoriaFiltrada ?
        `<p><strong>Mostrando: ${categoriaFiltrada} (${tareasFiltradas.length} tareas)</strong></p>` :
        `<p><strong> Mostrando: Todas las tareas (${tareasFiltradas.length})</strong></p>`;

    if (tareasFiltradas.length === 0) {
        listaContainer.innerHTML = infoFiltro + '<p>No hay tareas para mostrar</p>';
        return;
    }

    const listaHTML = tareasFiltradas.map(t => `
        <div class="tarea-item">
            <span>${t.texto}</span>
            <span>${t.categoria}</span>
            <button onclick="eliminarTarea(${t.id})">Eliminar</button>
        </div>
    `).join('');
    listaContainer.innerHTML = infoFiltro + listaHTML;
}

// ---- ELIMINAR TAREA ----
function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    guardarTareasLocal();
    guardarTareasSession();
    mostrarTareas();
}

// ---- BORRAR TODAS LAS TAREAS ----
function borrarTodas() {
    tareas = [];
    guardarTareasLocal();
    guardarTareasSession();
    mostrarTareas();
}

// ---- LOCALSTORAGE ----
function guardarTareasLocal() {
    localStorage.setItem('tareas-15', JSON.stringify(tareas));
    console.log('Guardado en localStorage:', tareas);
}
function cargarTareasLocal() {
    const guardadas = localStorage.getItem('tareas-15');
    if (guardadas) {
        tareas = JSON.parse(guardadas);
        console.log('Cargadas desde localStorage:', tareas);
    }
}

// ---- SESSIONSTORAGE ----
function guardarTareasSession() {
    sessionStorage.setItem('tareas-15', JSON.stringify(tareas));
    console.log('Guardado en sessionStorage:', tareas);
}
function cargarTareasSession() {
    const guardadas = sessionStorage.getItem('tareas-15');
    if (guardadas) {
        tareas = JSON.parse(guardadas);
        console.log(' Cargadas desde sessionStorage:', tareas);
    }
}

// ---- FILTRO POR CATEGORÍA (URLSearchParams) ----
function filtrarPorCategoria(categoria) {
    const url = new URL(window.location);
    if (categoria) {
        url.searchParams.set('categoria', categoria);
        console.log(`Aplicando filtro: ${categoria}`);
    } else {
        url.searchParams.delete('categoria');
        console.log('Mostrando todas las tareas');
    }
    window.history.pushState({}, '', url);
    mostrarTareas();
}
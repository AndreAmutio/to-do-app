const $ = (selector) => document.querySelector(selector);


let formulario = $("#formulario");
let tarea = $("#tarea");
let categoria = $("#categoria");
let listaTareas = $("#lista-tareas");              
let borrarTodo = $("#borrar-todo");

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  let texto = tarea.value.trim();          
  let tipoCategoria = categoria.value;

  if (texto === "") {
    alert("Por favor, escribí una tarea.");
    return;
  }

  let tareaDiv = document.createElement("div");
  tareaDiv.textContent = `${texto} - Categoría: ${tipoCategoria}`;

  let eliminar = document.createElement("button");
  eliminar.textContent = "Eliminar";
  eliminar.addEventListener("click", () => {
    tareaDiv.remove();
  });

  tareaDiv.appendChild(eliminar);
  listaTareas.appendChild(tareaDiv);

  formulario.reset();
});

borrarTodo.addEventListener("click", () => {
  listaTareas.innerHTML = "";
});
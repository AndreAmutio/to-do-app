# 📝 To-Do App con Filtrado de tareas

TO-DO-APP es una aplicación web simple y funcional para gestionar tareas. Permite agregar tareas con categorías, filtrarlas dinámicamente
 y guardar la información en localStorage y sessionStorage para mantener los datos entre sesiones.

---

## 🚀 Funcionalidades

- ✅ Agregar tareas con nombre y categoría
- 🔍 Filtrar tareas por categoría (Trabajo, Estudio, Personal)
- 🗑️ Eliminar tareas individuales o todas juntas
- 💾 Guardado automático en localStorage y sessionStorage
- 🌐 Filtro persistente mediante parámetros en la URL
- 🎨 Estética personalizada con CSS suave y responsivo
  
---

## 📦 Estructura del proyecto
 to-do-app/ ├── index.html      
* Estructura principal de la app ==> style.css
* Estilos visuales personalizados ==> app.js          
* Lógica de la aplicación (JS)
---

## 🧠 Tecnologías usadas
- HTML5
- CSS3
- JavaScript (DOM, localStorage, sessionStorage, URLSearchParams)
---

##  Detalles del funcionamiento
- Las tareas se guardan como objetos con id, texto y categoría.
- El filtro por categoría se aplica usando URLSearchParams, lo que permite compartir enlaces con filtros activos.
- Se usa localStorage para persistencia permanente y sessionStorage para la sesión actual.
- El diseño se adapta a pantallas pequeñas y evita que el input desaparezca al agregar muchas tareas.

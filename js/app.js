// ===== 1. Referencias a los elementos (solo con getElementById) =====
const formulario = document.getElementById("formulario-grupo");
const nombreInput = document.getElementById("nombre-grupo");
const estiloSelect = document.getElementById("estilo-grupo");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const listaGrupos = document.getElementById("lista-grupos");
const btnResaltar = document.getElementById("btn-resaltar");
const btnLimpiar = document.getElementById("btn-limpiar");
const titulo = document.getElementById("titulo");

// ===== 2. Función que crea un <li> y lo mete en la lista =====
function anadirGrupo(nombre, estilo) {
  const li = document.createElement("li");          // crea el <li>
  li.textContent = nombre + " (" + estilo + ")";    // le pone el texto
  listaGrupos.appendChild(li);                      // lo añade a la lista
}

// Actualiza el contador contando los <li> que hay en la lista
function actualizarContador() {
  contador.textContent = "Total de grupos: " + listaGrupos.children.length;
}

// ===== 3. Grupos iniciales =====
anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Rock");
anadirGrupo("Esne Beltza", "Folk");
actualizarContador();


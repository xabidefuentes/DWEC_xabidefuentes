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

// ===== 4. Añadir grupos desde el formulario =====
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // evita que la página se recargue

  const nombre = nombreInput.value.trim(); // quitamos espacios
  const estilo = estiloSelect.value;

  if (nombre === "") {
    // Error: nombre vacío
    mensaje.textContent = "Debes escribir un nombre de grupo";
    mensaje.style.color = "red";
  } else {
    // Todo correcto
    anadirGrupo(nombre, estilo);
    nombreInput.value = "";
    actualizarContador();
    mensaje.textContent = "Grupo añadido correctamente";
    mensaje.style.color = "green";
  }
});

// ===== 5. Resaltar título (alterna la clase "destacado") =====
btnResaltar.addEventListener("click", function () {
  titulo.className = titulo.className === "destacado" ? "" : "destacado";
});

// ===== 6. Borrar la lista =====
btnLimpiar.addEventListener("click", function () {
  listaGrupos.innerHTML = "";
  contador.textContent = "Total de grupos: 0";
  mensaje.textContent = "";
});

/**
 * validaciones.js
 * Validación del formulario de registro de la sede electrónica de Educación.
 *
 * Cada validación es una función independiente: recibe el valor del campo
 * y devuelve "" si es correcto o el mensaje de error si no.
 * Ejemplo desde la consola:  validarTelefono("612345678")  ->  ""
 */

/* ================= 1. VALIDACIONES (una función por campo) ================= */

function validarNombre(nombre) {
  return nombre.trim() ? "" : 'El campo "nombre" es obligatorio.';
}

function validarPrimerApellido(apellido) {
  return apellido.trim() ? "" : 'Debe rellenar el campo "primer apellido".';
}

// Formato dd/mm/aaaa, fecha que exista y persona mayor de edad.
function validarFechaNacimiento(fecha) {
  const errorFormato = 'El formato del campo "fecha de nacimiento" no es correcto, el formato es dd/mm/aaaa.';

  // Expresión regular: 2 números / 2 números / 4 números
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fecha.trim());
  if (!partes) return errorFormato;

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const anio = Number(partes[3]);

  // Si el día no existe (ej. 31/02) JavaScript lo pasa al mes siguiente: así lo detectamos.
  const nacimiento = new Date(anio, mes - 1, dia);
  if (nacimiento.getDate() !== dia || nacimiento.getMonth() !== mes - 1) return errorFormato;

  // Mayor de edad: el día que cumple 18 años tiene que ser hoy o antes.
  // Se calcula con la fecha de hoy, así no hay que tocar el código en el futuro.
  const cumple18 = new Date(anio + 18, mes - 1, dia);
  return cumple18 <= new Date() ? "" : "Debe ser mayor de edad para registrarse.";
}

// DNI: 8 números y una letra. La letra se calcula con el número % 23.
function validarDni(dni) {
  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  dni = dni.trim().toUpperCase();

  if (!dni) return 'Debe rellenar el campo "Documento".';
  if (!/^\d{8}[A-Z]$/.test(dni)) {
    return "Si es un DNI, consta de 9 caracteres, 8 numéricos y una letra al final. Si su DNI tiene menos de 9 caracteres, complete con 0 a la izquierda.";
  }
  const numero = Number(dni.slice(0, 8));
  return letras[numero % 23] === dni[8] ? "" : "La letra del DNI no es correcta.";
}

function validarSoporte(soporte) {
  return soporte.trim() ? "" : 'El campo "Número de soporte/IDESP/IXESP" es obligatorio.';
}

// Más de 12 caracteres, al menos un número y un símbolo de !@#%^&*
function validarPassword(password) {
  if (!password) return 'Debe rellenar el campo "contraseña".';
  if (password.length <= 12) return "La contraseña debe tener más de 12 caracteres.";
  if (!/\d/.test(password)) return "La contraseña debe contener al menos un número.";
  if (!/[!@#%^&*]/.test(password)) return "La contraseña debe contener un símbolo de los siguientes: !@#%^&*";
  return "";
}

function validarRepetirPassword(password, repetida) {
  if (!repetida) return 'Debe rellenar el campo "repetir contraseña".';
  return password === repetida ? "" : "Las contraseñas no coinciden.";
}

function validarEmail(email) {
  if (!email.trim()) return 'Debe rellenar el campo "Correo electrónico".';
  // algo @ algo . algo (sin espacios)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ? ""
    : "La dirección de correo electrónico no tiene un formato correcto.";
}

function validarRepetirEmail(email, repetido) {
  if (!repetido.trim()) return 'Debe rellenar el campo "repetir correo electrónico".';
  return email.trim() === repetido.trim() ? "" : "Los correos electrónicos no coinciden.";
}

// Al menos 9 dígitos. El primero debe ser 6, 7, 8, 9 o un +.
function validarTelefono(telefono) {
  telefono = telefono.replace(/\s/g, ""); // quitamos espacios
  if (!telefono) return 'Debe rellenar el campo "Teléfono móvil".';
  return /^(\+\d{9,}|[6-9]\d{8,})$/.test(telefono)
    ? ""
    : "El teléfono debe tener al menos 9 dígitos y empezar por 6, 7, 8, 9 o +.";
}

function validarDeclaracion(marcado) {
  return marcado ? "" : 'Debe aceptar la declaración de veracidad en el apartado "DECLARACIONES".';
}

function validarConsentimiento(marcado) {
  return marcado
    ? ""
    : 'Debe dar su consentimiento, en el apartado "DECLARACIONES", al tratamiento de sus datos de carácter personal.';
}

/* ================= 2. CONEXIÓN CON EL FORMULARIO ================= */

// Devuelve el valor de un campo a partir de su id.
function valor(id) {
  return document.getElementById(id).value;
}

// Escribe el mensaje de error debajo del campo (si está vacío, lo borra).
// Devuelve true si el campo es correcto.
function mostrarError(id, mensaje) {
  let aviso = document.getElementById("error-" + id);

  // La primera vez creamos el <small> donde se escribirá el error.
  if (!aviso) {
    aviso = document.createElement("small");
    aviso.id = "error-" + id;
    aviso.className = "error";
    document.getElementById(id).parentElement.after(aviso);
  }

  aviso.textContent = mensaje;
  document.getElementById(id).className = mensaje ? "invalido" : "valido";
  return mensaje === "";
}

/* ================= 3. ENVÍO ================= */

document.getElementById("formulario").addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que se envíe antes de validar

  // Se llama a cada validación y se guarda si todo va bien.
  const resultados = [
    mostrarError("nombre", validarNombre(valor("nombre"))),
    mostrarError("apellido1", validarPrimerApellido(valor("apellido1"))),
    mostrarError("fechaNacimiento", validarFechaNacimiento(valor("fechaNacimiento"))),
    mostrarError("documento", validarDni(valor("documento"))),
    mostrarError("password", validarPassword(valor("password"))),
    mostrarError("password2", validarRepetirPassword(valor("password"), valor("password2"))),
    mostrarError("soporte", validarSoporte(valor("soporte"))),
    mostrarError("email", validarEmail(valor("email"))),
    mostrarError("email2", validarRepetirEmail(valor("email"), valor("email2"))),
    mostrarError("telefono", validarTelefono(valor("telefono"))),
    mostrarError("declaro", validarDeclaracion(document.getElementById("declaro").checked)),
    mostrarError("consentimiento", validarConsentimiento(document.getElementById("consentimiento").checked)),
  ];

  // Si algún campo falló, no seguimos.
  if (resultados.includes(false)) return;

  // Confirmación antes de enviar.
  if (confirm("¿Está seguro de que desea enviar el formulario?")) {
    document.getElementById("formulario").submit();
  }
});

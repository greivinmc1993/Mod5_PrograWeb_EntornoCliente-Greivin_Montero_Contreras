// app.js - Pizzería Horno de Leña (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");
//! SIN ESTO DA ERROR HAY QUE CREARLO
const botonUbicar = document.getElementById("ubicar");

// ---------- Datos
const CLAVE_REGISTROS = "horno-de-lena.registros";
const CLAVE_UBICACION = "horno-de-lena.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
//? CAMBIO UNOS PARAMETROS PARA MI MEJOR ENTENDIMINETO
const colones = (numero) => `₡${Number(numero).toLocaleString("es-CR")}`;

//? switch: devuelve el nombre visible de cada categoría
//! R3: traduce los códigos de categoría a nombres visibles.
function nombreCategoria(categoria) {
  //? Pista: switch (categoria) {case "pizza": return "Pizzas"; … default: … }
  switch (categoria) {
    case "pizza":
      return "Pizzas";
    case "bebida":
      return "Bebidas";
    case "postre":
      return "Postres";  
    default:
      return "OTRA CATEGORIA";
  }
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  //? a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  const elegidos = catalogo.filter((producto) => filtro.value === "todos" || producto.categoria === filtro.value);

  //? b) destacado = catalogo.find(…) con x.destacado
  const destacado = catalogo.find((producto) => producto.destacado === true);

  //? c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  listaCatalogo.innerHTML = "";

  //?    crear un <li> con: nombre · categoría · precio
  for (const producto of elegidos) {
      const elemento = document.createElement("li");
      let texto = `${producto.nombre} . ${nombreCategoria(producto.categoria)} . ${colones(producto.precio)}`;

      //? si NO está disponible: classList.add("agotado") y agregar " (agotado)"
      if (!producto.disponible) {
          elemento.classList.add("agotado");
          texto += " (agotado)";
      }
      elemento.textContent = texto;

      //? si es el destacado: classList.add("destacado") y prepend; si no, append
      if (destacado && producto.codigo === destacado.codigo) {
          elemento.classList.add("destacado");
          listaCatalogo.prepend(elemento);
      }else{
        listaCatalogo.append(elemento);
      }
  }

  //? d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  //! R4: cuenta disponibles y calcula su promedio con filter, reduce y Math.round.
  const disponibles = elegidos.filter((producto) => producto.disponible);
  const suma = disponibles.reduce((acumulado, producto) => acumulado + producto.precio, 0);
  const promedio = disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0;

  //? e) resumen: "N disponibles · promedio ₡X"
  resumenCatalogo.textContent = `${disponibles.length} disponibles . promedio ${colones(promedio)}`;

  console.log("HOLA SOY MOSTRAR CATALOGO");
}

//! R5: agrega al select únicamente los productos que se pueden pedir
function llenarSelect() {
  //? Por cada disponible: crear <option> con value = codigo y texto = nombre (precio)
  selItem.innerHTML = "";
  const disponibles = catalogo.filter((producto) => producto.disponible);
  for (const producto of disponibles) {
    const opcion = document.createElement("option");
    opcion.value = producto.codigo;
    opcion.textContent = `${producto.nombre} (${colones(producto.precio)})`;
    selItem.append(opcion);
  }
}

// ---------- 2. Formulario
function registroDelFormulario() {
  //! R5: construye un Registro con los datos actuales del formulario.
  //? Buscar el item elegido con find (codigo === selItem.value)
  const productoElegido = catalogo.find((producto) => producto.codigo === selItem.value);
  if (!productoElegido) return null;

  console.log("AQUI ESTOY SOY EL REGISTRO DEL FORMULARIO");

  //? return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  return new Registro(cliente.value.trim(), productoElegido, cantidad.value, extra.checked);

}


function revisarFormulario() {
  //! R5: valida el formulario, actualiza el botón y calcula el total estimado
  //? nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  const nombreLimpio = cliente.value.trim();
  const nombreOk = nombreLimpio.length >= 3;
  const cantidadOk = Number(cantidad.value) >= 1;

  //? classList.toggle("error", …) en el nombre si escribió algo muy corto
  cliente.classList.toggle("error", nombreLimpio.length > 0 && !nombreOk);

  //? enviar.disabled = … (apagado si algo no está bien)
  enviar.disabled = !(nombreOk && cantidadOk && catalogo.length > 0 && selItem.value);

  //? estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  const registro = registroDelFormulario();
  estimado.textContent = `Estimado total ➡️ ${colones(registro ? registro.total() : 0)}`;

  console.log("AQUI ESTOY SOY EL REVISAR FORMULARIO");
};

// ---------- 3. Historial
function mostrarRegistros() {
  //! R6: muestra todos los pedidos en el historial.
  //? Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = "";
  for (const registro of registros) {
      const elemento = document.createElement("li");
      elemento.textContent = registro.resumen();
      listaRegistros.append(elemento);
  }

  console.log("AQUI ESTOY SOY EL MOSTRAR REGISTRO");  
};

function guardarRegistros() {
  //! R6: convierte el vector de pedidos a JSON y lo conserva en localStorage.
  //? localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));

  console.log("AQUI ESTOY SOY EL GUARDAR REGISTROS");  

};

function cargarRegistros() {
  //! R6: recupera los pedidos y reconstruye sus instancias para conservar sus métodos.
  // Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro
  //? getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const datosGuardados = localStorage.getItem(CLAVE_REGISTROS);
  if (datosGuardados === null) { registros = []; return; }
  try {
    const datos = JSON.parse(datosGuardados);
    registros = datos.map((dato) => new Registro(dato.cliente, dato.item, dato.cantidad, dato.extra, dato.fecha));
  } catch (error) {
    console.error("No se pudieron recuperar los pedidos guardados:", error);
    registros = [];
  }
}

//! R6: registra el pedido, guarda el historial y limpia el formulario.
//! YO HAGO AQUI LOS EVENTOS PARA PODER TENERLOS A TODOS EN UN BLOQUE EN CASO DE ERRORES
//? Pista: evento "submit" del formulario: preventDefault, crear, push, guardar, mostrar, reset y revisarFormulario()
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  revisarFormulario();

  if (enviar.disabled) {
      return;
  }

  const nuevoRegistro = registroDelFormulario();

  if (!nuevoRegistro) {
      return;
  }

  registros.push(nuevoRegistro);
  guardarRegistros();
  mostrarRegistros();

  formulario.reset();
  revisarFormulario();
});

//! R5: actualiza validación y estimado mientras se escriben los datos.
cliente.addEventListener("input", revisarFormulario);
cantidad.addEventListener("input", revisarFormulario);
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);

//! R4: al cambiar categoría, vuelve a dibujar el catálogo y su resumen.
filtro.addEventListener("change", mostrarCatalogo);


// ---------- 4. Geolocalización
function mostrarUbicacion(ubicacion) {
  //! R7: muestra las coordenadas guardadas y la fecha/hora local.
  //? "Ubicación guardada: lat, lng · fecha"
  const fechaFormateada = new Date(ubicacion.fecha).toLocaleString("es-CR");
  textoUbicacion.textContent = `Guardada ---> ${ubicacion.lat}, ${ubicacion.lng} . ${fechaFormateada}`;
}

//! R7: solicita permiso de ubicación y guarda latitud, longitud y fecha.
//? Pista: click en #ubicar: revisar "geolocation" in navigator, getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha }, setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.
botonUbicar.addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
      textoUbicacion.textContent = "La ubicación no está disponible en este navegador basura";
      return;
  }
  
  //? a) Si hay ubicación guardada, mostrarla
  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      const ubicacion = {
          lat: Number(posicion.coords.latitude.toFixed(4)),
          lng: Number(posicion.coords.longitude.toFixed(4)),
          fecha: new Date().toISOString()
      };
      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));
      mostrarUbicacion(ubicacion);
    },
    (error) => {textoUbicacion.textContent = `No se ubicó ${error.message}`;}
  );
});

//! R7: recupera la última ubicación al abrir la página.
//? b) cargarRegistros() y mostrarRegistros()
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) {
  try {
      mostrarUbicacion(JSON.parse(ubicacionGuardada));
  } catch (error) {
      console.error("No se pudo leer la ubicación guardada");
      textoUbicacion.textContent = "La ubicacion guardada falló";
  }
}

//! R6: carga y presenta el historial existente.
//? mostrarCatalogo(); llenarSelect(); revisarFormulario();
cargarRegistros();
mostrarRegistros();

//? c) fetch("data/menu.json") → respuesta.json() → catalogo = datos.menu;
fetch("data/menu.json")
  .then((respuesta) => {
    if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status} al cargar menu.json`);
    return respuesta.json();
  })
  .then((datos) => {
    catalogo = datos.menu;
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  })
  .catch((error) => {
    console.error("No se pudo cargar el menú:", error);
    resumenCatalogo.textContent = "No se pudo cargar el menú de productos.";
    enviar.disabled = true;
  });

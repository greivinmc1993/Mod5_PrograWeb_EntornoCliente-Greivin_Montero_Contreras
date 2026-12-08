// menu.js - fetch + métodos de vectores + localStorage recuerda el filtro
const tipo = document.getElementById("tipo");
const lista = document.getElementById("lista");
const resumen = document.getElementById("resumen");
let productos = [];

// Si se guardó un filtro antes, el select empieza con ese valor.
const filtroGuardado = localStorage.getItem("s17.filtro");
if (filtroGuardado !== null && ["todos", "bebida", "comida"].includes(filtroGuardado)) {
  tipo.value = filtroGuardado;
}

function mostrar() {
  // Primero deja solo productos disponibles, luego aplica el tipo y ordena por precio.
  const elegidos = productos
    .filter((producto) => producto.hay)
    .filter((producto) => tipo.value === "todos" || producto.tipo === tipo.value)
    .slice()
    .sort((a, b) => a.precio - b.precio);

  lista.replaceChildren();
  elegidos.forEach((producto) => {
    const elemento = document.createElement("li");
    elemento.textContent = `${producto.nombre} · ₡${producto.precio.toLocaleString("es-CR")}`;
    lista.append(elemento);
  });

  const total = elegidos.reduce((suma, producto) => suma + producto.precio, 0);
  resumen.textContent = `${elegidos.length} productos · total ₡${total.toLocaleString("es-CR")}`;
}

fetch("data/menu.json")
  .then((respuesta) => {
    if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
    return respuesta.json();
  })
  .then((datos) => {
    productos = datos.productos;
    console.log(`${datos.cafeteria}: ${productos.length} productos`);
    mostrar();
  })
  .catch((error) => {
    resumen.textContent = "No se pudo cargar el menú. Abra la página con Live Server.";
    console.error("Error al cargar menu.json:", error);
  });

tipo.addEventListener("change", () => {
  localStorage.setItem("s17.filtro", tipo.value);
  mostrar();
});

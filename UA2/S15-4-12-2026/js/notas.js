// S15 · Ejercicio 3 · Notas rápidas guardadas como JSON.
// Cada nota es un objeto { texto, hora } dentro de un vector.

document.addEventListener("DOMContentLoaded", () => {
  const campo = document.getElementById("nota");
  const botonAgregar = document.getElementById("agregar");
  const botonBorrar = document.getElementById("borrar");
  const lista = document.getElementById("lista");
  const cuenta = document.getElementById("cuenta");
  const CLAVE_NOTAS = "s15NotasRapidas";

  if (!campo || !botonAgregar || !botonBorrar || !lista || !cuenta) {
    console.error("No se encontraron todos los elementos de Notas rápidas.");
    return;
  }

  // Si no hay nada guardado (null), inicia con un vector vacío.
  let notas = [];
  const guardado = localStorage.getItem(CLAVE_NOTAS);

  if (guardado !== null) {
    try {
      const datos = JSON.parse(guardado);
      notas = Array.isArray(datos) ? datos : [];
    } catch (error) {
      console.error("No se pudieron leer las notas guardadas:", error);
      localStorage.removeItem(CLAVE_NOTAS);
    }
  }

  // Guarda el vector completo como texto JSON.
  function guardar() {
    localStorage.setItem(CLAVE_NOTAS, JSON.stringify(notas));
  }

  // Dibuja nuevamente todas las notas y el total.
  function mostrar() {
    lista.innerHTML = "";

    notas.forEach((nota) => {
      const elemento = document.createElement("li");
      const texto = document.createElement("span");
      const hora = document.createElement("small");

      texto.textContent = nota.texto;
      hora.textContent = nota.hora;

      elemento.append(texto, hora);
      lista.append(elemento);
    });

    cuenta.textContent = `Notas guardadas: ${notas.length}`;
  }

  // Agrega un objeto { texto, hora } al vector.
  function agregarNota() {
    const texto = campo.value.trim();
    if (texto === "") {
      campo.focus();
      return;
    }

    const nuevaNota = {
      texto,
      hora: new Date().toLocaleTimeString("es-CR", {
        hour: "numeric",
        minute: "2-digit"
      })
    };

    notas.push(nuevaNota);
    guardar();
    mostrar();

    campo.value = "";
    campo.focus();
  }

  // Vacía el vector y elimina su clave del almacenamiento.
  function borrarTodo() {
    notas = [];
    localStorage.removeItem(CLAVE_NOTAS);
    mostrar();
  }

  botonAgregar.addEventListener("click", agregarNota);
  campo.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") agregarNota();
  });
  botonBorrar.addEventListener("click", borrarTodo);

  mostrar();
});

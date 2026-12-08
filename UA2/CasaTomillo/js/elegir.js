// S12 + S13 + S15 · Selección y recuerdo del taller elegido.
// S15 guarda { fila, nivel, precio } como JSON en localStorage.

document.addEventListener("DOMContentLoaded", () => {
  const calendario = document.getElementById("calendario");

  if (!calendario) {
    console.error('No se encontró la sección con id="calendario".');
    return;
  }

  const tabla = calendario.querySelector("table");
  if (!tabla) {
    console.error("No se encontró la tabla de cursos.");
    return;
  }

  let resultado = document.getElementById("taller-elegido");
  if (!resultado) {
    resultado = document.createElement("p");
    resultado.id = "taller-elegido";
    resultado.textContent = "Seleccione una fila para ver el taller elegido.";
    calendario.append(resultado);
  }

  const filas = tabla.querySelectorAll("tbody tr");
  const CLAVE_TALLER = "casaTomilloTallerElegido";

  // Recupera el taller guardado al cargar la página.
  function recordarSeleccion() {
    const guardado = localStorage.getItem(CLAVE_TALLER);

    // Si no existe una selección anterior, no hay nada que restaurar.
    if (guardado === null) return;

    try {
      const dato = JSON.parse(guardado);
      const filaGuardada = filas[dato.fila];

      if (!filaGuardada) {
        localStorage.removeItem(CLAVE_TALLER);
        return;
      }

      filaGuardada.classList.add("seleccionada");
      resultado.textContent =
        `Elegido: ${dato.nivel} · ₡${dato.precio} (recordado)`;
    } catch (error) {
      console.error("No se pudo leer el taller guardado:", error);
      localStorage.removeItem(CLAVE_TALLER);
    }
  }

  // El segundo parámetro (i) es la posición de cada fila en el tbody.
  filas.forEach((fila, i) => {
    fila.addEventListener("mouseover", () => {
      fila.classList.add("encima");
    });

    fila.addEventListener("mouseout", () => {
      fila.classList.remove("encima");
    });

    fila.addEventListener("click", () => {
      // Solo puede quedar una fila seleccionada.
      filas.forEach((otraFila) => {
        otraFila.classList.remove("seleccionada");
      });
      fila.classList.add("seleccionada");

      const nivel = fila.querySelector("th")?.textContent.trim();
      const precio = fila.lastElementChild?.textContent.trim();

      if (nivel && precio) {
        resultado.textContent = `Elegido: ${nivel} · ₡${precio}`;

        // Guarda la posición y los datos visibles de la fila como un objeto JSON.
        const dato = { fila: i, nivel, precio };
        localStorage.setItem(CLAVE_TALLER, JSON.stringify(dato));
      }

      const seleccionadas = tabla.querySelectorAll("tbody tr.seleccionada").length;
      console.log(`Elegido: ${nivel} · filas seleccionadas: ${seleccionadas}`);
    });
  });

  // Restaura la selección después de registrar los manejadores.
  recordarSeleccion();
});

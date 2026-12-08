// S11 · Ejercicio 2 · Elegir un taller en la tabla.
// Responde al mouse en las filas del calendario de cursos.html.

document.addEventListener("DOMContentLoaded", () => {
  const calendario = document.getElementById("calendario");

  if (!calendario) {
    console.error('No se encontró la sección con id="calendario".');
    return;
  }

  const filas = calendario.querySelectorAll("tbody tr");
  const resultado = document.createElement("p");
  resultado.id = "taller-elegido";
  resultado.textContent = "Todavía no ha elegido un taller.";
  calendario.append(resultado);

  filas.forEach((fila) => {
    fila.addEventListener("mouseover", () => {
      const nivel = fila.querySelector("th")?.textContent.trim();
      if (nivel) console.log("¿Nivel?", nivel);
    });

    fila.addEventListener("click", () => {
      const nivel = fila.querySelector("th")?.textContent.trim();
      const precio = fila.lastElementChild?.textContent.trim();

      if (nivel && precio) {
        resultado.textContent = `Elegido: ${nivel} · ₡${precio}`;
      }
    });
  });
});

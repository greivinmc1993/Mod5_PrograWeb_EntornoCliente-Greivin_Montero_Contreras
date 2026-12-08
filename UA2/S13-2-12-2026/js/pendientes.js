// S13 · Pendientes del día.
// Cada clic alterna la clase "hecha" y actualiza el resumen.

document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("pendientes");
  const resumen = document.getElementById("resumen");

  if (!lista || !resumen) {
    console.error("No se encontró la lista #pendientes o el párrafo #resumen.");
    return;
  }

  // Cuenta cuántas tareas tienen actualmente la clase "hecha".
  function actualizarResumen() {
    const total = lista.querySelectorAll("li").length;
    const hechas = lista.querySelectorAll("li.hecha").length;
    resumen.textContent = `Hechas: ${hechas} de ${total}`;
  }

  // Cada tarea puede marcarse o desmarcarse con un clic.
  lista.querySelectorAll("li").forEach((tarea) => {
    tarea.addEventListener("click", () => {
      tarea.classList.toggle("hecha");
      actualizarResumen();
    });
  });

  // Muestra el resumen inicial: ninguna tarea marcada.
  actualizarResumen();
});

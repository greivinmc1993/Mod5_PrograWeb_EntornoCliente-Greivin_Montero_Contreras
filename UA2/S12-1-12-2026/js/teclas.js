// S12 · Ejercicio 3 · Mostrar la última tecla pulsada y el contador.
// El archivo se carga desde el head, sin defer; esperamos DOMContentLoaded.

document.addEventListener("DOMContentLoaded", () => {
  const tecla = document.getElementById("tecla");
  const contador = document.getElementById("contador");
  let pulsadas = 0;

  // keydown ocurre cuando se presiona una tecla.
  document.addEventListener("keydown", (e) => {
    pulsadas += 1;
    tecla.textContent = `Tecla: ${e.key} · código: ${e.code}`;
    contador.textContent = `Teclas pulsadas: ${pulsadas}`;
  });

  // keyup ocurre cuando se suelta la tecla.
  document.addEventListener("keyup", (e) => {
    console.log(`Se soltó la tecla: ${e.key}`);
  });
});

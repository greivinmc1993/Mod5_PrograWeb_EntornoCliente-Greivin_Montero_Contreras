// S11 · Ejercicio 3 · Mostrar la tecla pulsada
// Archivo: UA2/S11/teclas/js/teclas.js
// El script se carga en el head sin defer; por eso esperamos
// a DOMContentLoaded antes de buscar los elementos del HTML.

document.addEventListener("DOMContentLoaded", () => {
  const tecla = document.getElementById("tecla");
  const contador = document.getElementById("contador");
  let pulsadas = 0;

  document.addEventListener("keydown", (e) => {
    pulsadas += 1;

    tecla.textContent = `Tecla: ${e.key} · código: ${e.code}`;
    contador.textContent = `Teclas pulsadas: ${pulsadas}`;
  });

  document.addEventListener("keyup", (e) => {
    console.log(`Se soltó la tecla: ${e.key}`);
  });
});

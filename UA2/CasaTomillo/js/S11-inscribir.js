// S11 · Ejercicio 1 · El formulario inscribe en el grupo.
// Integra el formulario real de contacto.html con el controlador MVC.

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector("#inscripcion form");
  const nombre = document.getElementById("nombre");
  const personas = document.getElementById("personas");

  if (!formulario || !nombre || !personas) {
    console.error("No se encontró el formulario, el nombre o la cantidad de cupos.");
    return;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nombreLimpio = nombre.value.trim();
    const cantidad = Number(personas.value);

    if (nombreLimpio === "" || !Number.isInteger(cantidad) || cantidad < 1 || cantidad > 8) {
      console.warn("Ingrese un nombre y una cantidad válida de cupos (1 a 8).");
      return;
    }

    // controlador se crea en js/mvc/grupo.js, cargado antes que este archivo.
    const aceptada = controlador.inscribir(nombreLimpio, cantidad);

    if (aceptada) {
      controlador.actualizar();
      formulario.reset();
    }
    // Si no hay cupo, se conserva lo escrito para que la persona pueda corregirlo.
  });

  personas.addEventListener("input", () => {
    console.log("Cupos solicitados:", Number(personas.value));
  });
});

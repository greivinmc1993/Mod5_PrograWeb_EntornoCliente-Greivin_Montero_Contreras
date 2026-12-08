// S12 · Ejercicio 1 · El formulario inscribe en el grupo
// Integra el formulario real de contacto.html con el MVC de S9 y S10.
// El modelo admite hasta 8 personas en el grupo de Masa madre.

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector("#inscripcion form");
  const nombre = document.getElementById("nombre");
  const personas = document.getElementById("personas");

  if (!formulario || !nombre || !personas) {
    console.error("No se encontró el formulario, el nombre o la cantidad de cupos.");
    return;
  }

  formulario.addEventListener("submit", (evento) => {
    // Evita que el navegador recargue la página al enviar el formulario.
    evento.preventDefault();

    const nombreLimpio = nombre.value.trim();
    const cantidad = Number(personas.value);

    // Comprueba los datos antes de llamar al controlador.
    if (
      nombreLimpio === "" ||
      !Number.isInteger(cantidad) ||
      cantidad < 1 ||
      cantidad > 8
    ) {
      controlador.vista.error("Ingrese un nombre y una cantidad válida de cupos (1 a 8).");
      return;
    }

    // Usa el controlador MVC real del proyecto (no existe una variable grupoPan).
    const aceptada = controlador.inscribir(nombreLimpio, cantidad);

    if (aceptada) {
      controlador.actualizar();
      formulario.reset();
    }
    // Si no hay espacio, el controlador muestra el error y se conservan los datos.
  });

  // input ocurre cada vez que cambia el valor mientras se escribe o ajusta.
  personas.addEventListener("input", () => {
    console.log("Cupos solicitados:", Number(personas.value));
  });
});

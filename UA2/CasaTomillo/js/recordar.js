// S15 · Ejercicio 2 · Recordar nombre y correo del formulario.
// Los dos campos se guardan juntos en un solo objeto JSON.

document.addEventListener("DOMContentLoaded", () => {
  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const CLAVE_DATOS = "casaTomilloDatosContacto";

  if (!nombre || !correo) {
    console.error("No se encontraron los campos de nombre y correo.");
    return;
  }

  // Recupera los datos anteriores. Si no hay datos, getItem devuelve null.
  const guardado = localStorage.getItem(CLAVE_DATOS);

  if (guardado !== null) {
    try {
      const datos = JSON.parse(guardado);
      nombre.value = typeof datos.nombre === "string" ? datos.nombre : "";
      correo.value = typeof datos.correo === "string" ? datos.correo : "";
    } catch (error) {
      console.error("No se pudieron recuperar los datos del formulario:", error);
      localStorage.removeItem(CLAVE_DATOS);
    }
  }

  // Guarda ambos valores cada vez que cambia cualquiera de los dos campos.
  function guardarDatos() {
    const datos = {
      nombre: nombre.value,
      correo: correo.value
    };

    localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos));
  }

  nombre.addEventListener("input", guardarDatos);
  correo.addEventListener("input", guardarDatos);
});

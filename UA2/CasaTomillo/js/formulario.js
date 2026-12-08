// S10 · Ejercicio 4 · Los controles del formulario
// Selectores ajustados al formulario real de contacto.html.

document.addEventListener("DOMContentLoaded", () => {
  // nivel es un grupo de tres radio buttons, no un select.
  const niveles = document.getElementsByName("nivel");

  console.log(`Opciones de nivel: ${niveles.length}`);

  // Muestra el value de cada radio: ninguna, basica y avanzada.
  niveles.forEach((opcion) => {
    console.log(`value de una opción: ${opcion.value}`);
  });

  // Cuenta todos los input de la página, incluido el checkbox del menú.
  const campos = document.getElementsByTagName("input");
  console.log(`Campos <input> en la página: ${campos.length}`);

  // El select taller contiene una opción inicial «Seleccione…».
  const selectorTaller = document.getElementsByName("taller")[0];

  if (!selectorTaller) {
    console.error('No se encontró el selector con name="taller".');
    return;
  }

  const opciones = selectorTaller.querySelectorAll("option");
  const talleres = Array.from(opciones).slice(1);

  console.log(`Talleres en la lista: ${talleres.length}`);
  console.log(`Primer taller: ${talleres[0].textContent.trim()}`);
});

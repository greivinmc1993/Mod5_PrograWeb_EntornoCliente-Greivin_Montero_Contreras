// S10 · Ejercicio 2 · Las tarjetas de la portada
// Selectores ajustados al HTML real de Casa Tomillo.

document.addEventListener("DOMContentLoaded", () => {
  // La sección real tiene id="propuestas".
  const caja = document.getElementById("propuestas");

  if (!caja) {
    console.error('No se encontró la sección con id="propuestas".');
    return;
  }

  // Cuenta las tarjetas por su clase real.
  const tarjetas = caja.getElementsByClassName("tarjeta");
  console.log(`Tarjetas en la página: ${tarjetas.length}`);

  // Lee los títulos usando la clase real .tarjeta-titulo.
  const titulos = caja.querySelectorAll(".tarjeta-titulo");
  titulos.forEach((titulo) => {
    console.log(`Título: ${titulo.textContent.trim()}`);
  });

  // Cuenta los párrafos existentes dentro de la sección (7).
  const parrafos = caja.getElementsByTagName("p");
  console.log(`Párrafos en la sección: ${parrafos.length}`);

  // Pone en negrita el precio de la primera tarjeta.
  const primerDato = caja.querySelector(".tarjeta-dato");
  if (primerDato) {
    primerDato.innerHTML = `<strong>${primerDato.textContent}</strong>`;
  }

  // Agrega el aviso de matrícula al final de la sección.
  // Se evita duplicarlo si el script se carga más de una vez.
  if (!caja.querySelector("#aviso-matricula")) {
    const aviso = document.createElement("p");
    aviso.id = "aviso-matricula";
    aviso.textContent = "Matrícula abierta: ₡10 000 por persona.";
    caja.append(aviso);
  }
});

// S16 · Ejercicio 3 · Solicitar ubicación y crear un enlace a OpenStreetMap.

document.addEventListener("DOMContentLoaded", () => {
  const boton = document.getElementById("ubicar");
  const resultado = document.getElementById("resultado");

  if (!boton || !resultado) {
    console.error("No se encontraron los controles de geolocalización.");
    return;
  }

  // Al hacer clic, solicita permiso para obtener la ubicación del dispositivo.
  boton.addEventListener("click", () => {
    if (!navigator.geolocation) {
      resultado.textContent = "Sin ubicación: este navegador no admite geolocalización.";
      return;
    }

    resultado.textContent = "Solicitando ubicación…";
    boton.disabled = true;

    navigator.geolocation.getCurrentPosition(
      (posicion) => {
        // Obtiene las coordenadas devueltas por el navegador.
        const latitud = posicion.coords.latitude;
        const longitud = posicion.coords.longitude;

        // Crea un enlace de OpenStreetMap usando las coordenadas reales.
        const enlace = document.createElement("a");
        enlace.href = `https://www.openstreetmap.org/?mlat=${latitud}&mlon=${longitud}#map=16/${latitud}/${longitud}`;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.textContent = `Ver ${latitud.toFixed(4)}, ${longitud.toFixed(4)} en el mapa`;

        resultado.replaceChildren(enlace);
        boton.disabled = false;
      },
      (problema) => {
        // Muestra el mensaje de error si se deniega el permiso o falla la ubicación.
        resultado.textContent = `Sin ubicación: ${problema.message}`;
        boton.disabled = false;
      }
    );
  });
});

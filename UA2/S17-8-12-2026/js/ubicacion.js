// ubicacion.js - Geolocalización guardada en localStorage (S15 + S16)
const estado = document.getElementById("estado");
const botonGuardar = document.getElementById("guardar");
const botonOlvidar = document.getElementById("olvidar");
const CLAVE = "s17.ubicacion";

// Muestra los datos guardados y crea un enlace para abrir el mapa.
function mostrar(dato) {
  estado.textContent = `Última ubicación: ${dato.lat}, ${dato.lng} (guardada a las ${dato.hora}) `;
  const enlace = document.createElement("a");
  enlace.href = `https://www.openstreetmap.org/?mlat=${dato.lat}&mlon=${dato.lng}#map=16/${dato.lat}/${dato.lng}`;
  enlace.textContent = "Ver en OpenStreetMap";
  enlace.target = "_blank";
  enlace.rel = "noopener noreferrer";
  estado.append(enlace);
}

// Al cargar: recupera el texto, lo convierte a objeto y lo muestra.
const textoGuardado = localStorage.getItem(CLAVE);
if (textoGuardado !== null) {
  try {
    mostrar(JSON.parse(textoGuardado));
    console.log("Ubicación recuperada de localStorage");
  } catch (error) {
    estado.textContent = "La ubicación guardada no tiene un formato válido.";
    console.error("No se pudo leer la ubicación:", error);
  }
}

botonGuardar.addEventListener("click", () => {
  if (!navigator.geolocation) {
    estado.textContent = "Este navegador no permite obtener la ubicación.";
    return;
  }

  estado.textContent = "Solicitando ubicación…";
  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      const dato = {
        lat: Number(posicion.coords.latitude.toFixed(4)),
        lng: Number(posicion.coords.longitude.toFixed(4)),
        hora: new Date().toLocaleTimeString("es-CR")
      };
      localStorage.setItem(CLAVE, JSON.stringify(dato));
      mostrar(dato);
      console.log(`Guardado: ${localStorage.getItem(CLAVE)}`);
    },
    (problema) => {
      estado.textContent = `No se pudo obtener la ubicación: ${problema.message}`;
      console.error("Error de geolocalización:", problema);
    }
  );
});

botonOlvidar.addEventListener("click", () => {
  localStorage.removeItem(CLAVE);
  estado.textContent = "Sin ubicación guardada.";
  console.log(`Después de olvidar: ${localStorage.getItem(CLAVE)}`);
});

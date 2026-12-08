const estado = document.getElementById("estado");
const botonGuardar = document.getElementById("guardar");
const botonOlvidar = document.getElementById("olvidar");
const CLAVE = "s17.ubicacion";

function mostrar(dato){
    estado.textContent = `Ultima ubicación : ${dato.lat}, ${dato.lng} (guarda a las ${dato.hora})`;

    const enlace = document.createElement("a");
    enlace.href = `https://www.openstreetmap.org/?mlat=${}`;
}

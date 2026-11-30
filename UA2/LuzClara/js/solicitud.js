//! EL FORMULARIO CREA RESERVAS 


//* EL FORM DENTRO DE SECTION CON ID SOLICITUD
const formulario = document.querySelector("#solicitud form");
//* LISTA TIPO SESION SELECT POR ID
const tipoSesion = document.getElementById("tipo");
//* SE CREA UN ONJETO CON PRECIOS DE LOS PRODUCTOS
const precioTipo = {retrato: 45000, producto: 30000, evento: 120000};
//* CREA UN TEXTO DE AYUDA
const ayudaTipo = document.createElement("small");
//* La clase CSS de los textos de ayuda del formulario 
ayudaTipo.className = "campo-ayuda"; 
//* Se agrega al padre del select (el <p class="campo">) 
tipoSesion.parentElement.append(ayudaTipo); 
//* "change": la persona eligió otra opción de la lista 
tipoSesion.addEventListener("change", () => { 
//* Precio de la opción elegida (undefined si es «Seleccione…») 
const precio1 = preciosTipo[tipoSesion.value]; 
if (precio1 === undefined) { 
    ayudaTipo.textContent = "";   //* sin precio: se borra la ayuda 
    return;                       //* y termina el callback 
} 
ayudaTipo.textContent = `Desde ₡${precio1.toLocaleString("es-CR")}`; 
}); 

//* PARTE B · "submit": se pulsó «Enviar solicitud» (formulario válido) 
formulario.addEventListener("submit", (evento) => { 
//* Cancela el envío normal: la página NO se recarga 
    evento.preventDefault(); 
//* El nombre escrito, sin espacios al inicio ni al final 
    const cliente1 = document.getElementById("nombre").value.trim(); 
//* value de la opción (retrato…) y su texto visible (Retrato…) 
    const tipo = tipoSesion.value; 
    const servicio = tipoSesion.selectedOptions[0].textContent; 
//* reservas: el CONTROLADOR creado en reservas.js (S9) 
//* CONTROLADOR · reservar: crea la Reserva y se la pasa al MODELO 
    reservas.reservar(cliente1, servicio, preciosTipo[tipo]); 
//* CONTROLADOR · actualizar: toma los datos del MODELO y los 
//* entrega a la VISTA (mostrar y mostrarIngresos) 
    reservas.actualizar(); 
//* Deja el formulario vacío y borra la ayuda del precio 
    formulario.reset(); 
    ayudaTipo.textContent = ""; 
}); 


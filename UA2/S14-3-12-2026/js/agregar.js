// S14 · Ejercicio 4 · Botón habilitado solo cuando hay texto.

document.addEventListener("DOMContentLoaded", () => {
  const campo = document.getElementById("idea");
  const boton = document.getElementById("agregar");
  const lista = document.getElementById("ideas");

  if (!campo || !boton || !lista) {
    console.error("No se encontraron los controles de la lista de ideas.");
    return;
  }

  // Apaga el botón si el campo está vacío o contiene solo espacios.
  function revisarBoton() {
    boton.disabled = campo.value.trim() === "";
  }

  // Agrega el texto como un nuevo elemento de lista.
  function agregarIdea() {
    const texto = campo.value.trim();
    if (texto === "") return;

    const elemento = document.createElement("li");
    elemento.textContent = texto;
    lista.append(elemento);

    // Limpia el campo y vuelve a apagar el botón.
    campo.value = "";
    revisarBoton();
    campo.focus();
  }

  // Cada cambio de texto vuelve a revisar si se puede agregar.
  campo.addEventListener("input", revisarBoton);

  // El clic agrega la idea y restablece el estado del botón.
  boton.addEventListener("click", agregarIdea);

  // Estado inicial: el botón comienza deshabilitado.
  revisarBoton();
});

// S14 · Casa Tomillo · Ejercicios 1, 2 y 3
// Este archivo agrupa los tres comportamientos de la práctica autónoma.

(() => {
  document.addEventListener("DOMContentLoaded", () => {
    // Referencias a controles que ya existen en contacto.html.
    const form = document.querySelector("#inscripcion form");
    const taller = document.getElementById("taller");
    const cupoCampo = document.getElementById("personas");
    const radiosNivel = document.querySelectorAll('input[name="nivel"]');
    const acepto = document.getElementById("acepto");
    const botonEnviar = form?.querySelector('button[type="submit"]');
    const grupoRadios = document.querySelector(".grupo-opciones");

    if (!form || !taller || !cupoCampo || !acepto || !botonEnviar || !grupoRadios) {
      console.error("S14: faltan controles del formulario de Casa Tomillo.");
      return;
    }

    // Relaciona el value de cada radio con el texto que verá la persona.
    const textosNivel = {
      ninguna: "ninguna experiencia",
      basica: "cocina en casa",
      avanzada: "formación previa"
    };

    // Crea el resumen una sola vez, debajo de las opciones de nivel.
    let resumen = form.querySelector(".resumen-cupo");
    if (!resumen) {
      resumen = document.createElement("p");
      resumen.className = "resumen-cupo";
      resumen.setAttribute("role", "status");
      resumen.setAttribute("aria-live", "polite");
      resumen.textContent = "Elija un taller para ver el resumen.";
      grupoRadios.insertAdjacentElement("afterend", resumen);
    }

    // Ejercicio 1: Cocina de la casa no admite el nivel avanzado.
    function revisarNivel() {
      const avanzada = form.querySelector('input[name="nivel"][value="avanzada"]');
      if (!avanzada) return;

      const esCocina = taller.value === "cocina";
      avanzada.disabled = esCocina;

      // Si estaba seleccionado, lo desmarca al elegir Cocina de la casa.
      if (esCocina && avanzada.checked) {
        avanzada.checked = false;
      }
    }

    // Devuelve el texto del nivel seleccionado; recorre el grupo de radios.
    function nivelElegido() {
      for (const radio of radiosNivel) {
        if (radio.checked) {
          return textosNivel[radio.value] || radio.value;
        }
      }
      return "sin nivel seleccionado";
    }

    // Ejercicio 2: actualiza el resumen cada vez que cambia un dato.
    function actualizarResumen() {
      const opcionTaller = taller.selectedOptions[0];
      const nombreTaller = taller.value
        ? opcionTaller.textContent.trim()
        : "";

      if (!nombreTaller) {
        resumen.textContent = "Elija un taller para ver el resumen.";
        return;
      }

      const cantidad = Number(cupoCampo.value);
      const palabraCupo = cantidad === 1 ? "cupo" : "cupos";
      resumen.textContent =
        `${nombreTaller} · ${cantidad} ${palabraCupo} · ${nivelElegido()}`;
    }

    // Ejercicio 3: el botón solo se habilita si la casilla está marcada.
    function actualizarEnvioCT() {
      botonEnviar.disabled = !acepto.checked;
    }

    // El taller controla si el nivel avanzado está disponible.
    taller.addEventListener("change", () => {
      revisarNivel();
      actualizarResumen();
    });

    // El resumen responde inmediatamente al cambiar la cantidad de cupos.
    cupoCampo.addEventListener("input", actualizarResumen);

    // Cada radio actualiza el texto del resumen.
    radiosNivel.forEach((radio) => {
      radio.addEventListener("change", actualizarResumen);
    });

    // La casilla controla el estado del botón Enviar solicitud.
    acepto.addEventListener("change", actualizarEnvioCT);

    // Al resetear, el navegador restaura los valores después del evento reset.
    form.addEventListener("reset", () => {
      setTimeout(() => {
        revisarNivel();
        actualizarResumen();
        actualizarEnvioCT();
      }, 0);
    });

    // Establece los estados correctos al cargar la página.
    revisarNivel();
    actualizarResumen();
    actualizarEnvioCT();
  });
})();

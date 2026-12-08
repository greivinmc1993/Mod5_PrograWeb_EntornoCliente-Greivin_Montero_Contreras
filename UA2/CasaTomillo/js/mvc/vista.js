// S10 + S13 · Vista de la miniaplicación MVC.
// La vista representa el modelo en el DOM. No modifica el modelo.

class VistaGrupo {
  mostrar(grupo) {
    const estado = document.getElementById("estado-grupo");
    const lista = document.getElementById("lista-grupo");
    const aviso = document.getElementById("aviso-grupo");

    if (!estado || !lista || !aviso) {
      console.error("No se encontró completa la sección #grupo en contacto.html.");
      return;
    }

    // Muestra el taller y la cantidad de personas inscritas.
    const ocupados = grupo.ocupados();
    const lleno = ocupados >= 8;
    estado.textContent = `${grupo.taller} · ${ocupados} de 8`;

    // S13: alterna las clases según la condición del grupo.
    // Si está lleno, quita grupo-abierto y pone grupo-lleno; si no, al contrario.
    estado.classList.toggle("grupo-lleno", lleno);
    estado.classList.toggle("grupo-abierto", !lleno);

    // Limpia la representación anterior y vuelve a dibujar la lista.
    lista.innerHTML = "";

    grupo.lista.forEach((inscripcion) => {
      const elemento = document.createElement("li");
      const cantidad = document.createElement("strong");

      elemento.append(`${inscripcion.nombre}: `);
      cantidad.textContent = inscripcion.personas;
      elemento.append(cantidad);
      lista.append(elemento);
    });
  }

  limpiarError() {
    const aviso = document.getElementById("aviso-grupo");
    if (aviso) {
      aviso.textContent = "";
      aviso.classList.remove("aviso-error");
    }
  }

  error(texto) {
    const aviso = document.getElementById("aviso-grupo");

    if (aviso) {
      aviso.textContent = texto;
      // S13: el CSS pinta el aviso; JavaScript solo aplica la clase.
      aviso.classList.add("aviso-error");
    }

    console.error(texto);
  }
}

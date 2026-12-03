
// vista.js
// VISTA: muestra la información del grupo.

class VistaGrupo {

    // Muestra el estado del grupo y sus inscripciones.

    mostrar(grupo) {

        // Mostramos el nombre del taller y los espacios ocupados.
        console.log(
            `${grupo.taller} · ${grupo.ocupados()} de 8`
        );

        // Recorremos las inscripciones para mostrar cada persona.
        grupo.lista.forEach((x) => {

            console.log(`- ${x.nombre}: ${x.personas}`);
        });
    }


    // Muestra mensajes de error en rojo en la consola.

    error(texto) {

        console.error(texto);
    }
}

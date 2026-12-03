
// controlador.js
// CONTROLADOR: conecta el modelo con la vista.

class ControladorGrupo {

    // Recibe el modelo y la vista.
    constructor(modelo, vista) {

        this.modelo = modelo;
        this.vista = vista;
    }


    // Intenta inscribir personas en el grupo.

    inscribir(nombre, personas) {

        // Creamos un nuevo objeto de inscripción.
        const nuevaInscripcion = new Inscripcion(
            nombre,
            personas
        );

        // Intentamos agregarlo al modelo.
        const aceptada = this.modelo.agregar(nuevaInscripcion);

        // Si el modelo rechaza la inscripción, mostramos el error.
        if (!aceptada) {

            this.vista.error(
                `No hay cupo para ${nombre} (${personas})`
            );
        }
    }


    // Actualiza la información que muestra la vista.

    actualizar() {

        this.vista.mostrar(this.modelo);
    }
}

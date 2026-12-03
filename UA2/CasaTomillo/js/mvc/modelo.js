
// modelo.js
// MODELO: administra las inscripciones del grupo.

class Inscripcion {

    constructor(nombre, personas) {

        this.nombre = nombre;
        this.personas = personas;
    }
}


class Grupo {

    constructor(taller) {

        this.taller = taller;

        // Vector donde se guardarán las inscripciones.
        this.lista = [];
    }


    // Calcula cuántas personas están inscritas.

    ocupados() {

        let suma = 0;

        this.lista.forEach((x) => {
            suma += x.personas;
        });

        return suma;
    }


    // Intenta agregar una inscripción.

    agregar(inscripcion) {

        // Comprobamos si se supera el límite de 8 personas.
        if (this.ocupados() + inscripcion.personas > 8) {

            return false;
        }

        // Si hay espacio, agregamos la inscripción.
        this.lista.push(inscripcion);

        return true;
    }
}

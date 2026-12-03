
// curso.js
// Clase que representa un curso o taller.

class Curso {

    // CONSTRUCTOR:
    // Recibe los datos iniciales del curso.
    constructor(nombre, precio, vacantes) {

        this.nombre = nombre;
        this.precio = precio;
        this.vacantes = vacantes;
    }


    // MÉTODO 1: INSCRIBIR
    // Recibe la cantidad de personas que queremos inscribir.

    inscribir(cantidad) {

        // Comprobamos si hay suficientes vacantes.
        if (cantidad > this.vacantes) {

            // Si no hay espacio, devolvemos un mensaje.
            return `Solo quedan ${this.vacantes} cupos`;
        }

        // Si hay espacio, restamos las vacantes disponibles.
        this.vacantes = this.vacantes - cantidad;

        // Devolvemos el resultado de la inscripción.
        return `Inscritas ${cantidad}. Quedan ${this.vacantes}`;
    }


    // MÉTODO 2: RESUMEN
    // Devuelve los datos del curso en formato de texto.

    resumen() {

        return `${this.nombre} · ${enColones(this.precio)} · ${this.vacantes} cupos`;
    }
}


// CREACIÓN DE OBJETOS

const masaMadre = new Curso(
    "Panadería · Masa madre",
    95000,
    8
);

const tartas = new Curso(
    "Repostería · Tartas",
    82000,
    3
);


// LLAMADAS A LOS MÉTODOS

console.log(masaMadre.resumen());

console.log(masaMadre.inscribir(2));

console.log(tartas.inscribir(5));

console.log(tartas.inscribir(3));

console.log(tartas.resumen());

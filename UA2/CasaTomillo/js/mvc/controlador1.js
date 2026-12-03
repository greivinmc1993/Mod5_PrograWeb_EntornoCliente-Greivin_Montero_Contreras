//! CONECTA EL MODELO CON LA VISTA

class ControladorGrupo {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }

    inscribir(nombre, personas){
        const nuevaInscripcion = new Inscripcion(nombre, personas);

    const aceptada = this.modelo.agregar(nuevaInscripcion);

    if (!aceptada) {
        this.vista.error("No hay cupo");
    }

    }

    actualizar(){
        this.vista.mostrar(this.modelo);
    }

}
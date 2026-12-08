// S10 · Controlador MVC
// Conecta el modelo Grupo con la vista VistaGrupo.

class ControladorGrupo {
  constructor(modelo, vista) {
    this.modelo = modelo;
    this.vista = vista;
  }

  inscribir(nombre, personas) {
    const nuevaInscripcion = new Inscripcion(nombre, personas);
    const aceptada = this.modelo.agregar(nuevaInscripcion);

    if (!aceptada) {
      this.vista.error(`No hay cupo para ${nombre} (${personas})`);
      return false;
    }

    this.vista.limpiarError();
    return true;
  }

  actualizar() {
    this.vista.mostrar(this.modelo);
  }
}

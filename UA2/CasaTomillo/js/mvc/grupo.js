// S10 · Arranque de la miniaplicación MVC de Casa Tomillo.

const modelo = new Grupo("Masa madre");
const vista = new VistaGrupo();
const controlador = new ControladorGrupo(modelo, vista);

// Datos de demostración de la práctica: Marta (3), Jorge (4).
controlador.inscribir("Marta Solís", 3);
controlador.inscribir("Jorge Vega", 4);

// Esta inscripción de 2 personas se rechaza porque solo queda 1 cupo.
// El mensaje permite comprobar el método error() de la vista.
controlador.inscribir("Elena Ruiz", 2);

// Dibuja el estado final: Masa madre · 7 de 8.
controlador.actualizar();

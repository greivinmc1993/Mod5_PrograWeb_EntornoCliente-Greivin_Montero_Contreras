
// grupo.js
// ARRANQUE: ponemos en funcionamiento la aplicación.

// Creamos el modelo con el nombre del taller.
const modelo = new Grupo("Masa madre");

// Creamos la vista.
const vista = new VistaGrupo();

// Creamos el controlador y le entregamos modelo y vista.
const controlador = new ControladorGrupo(modelo, vista);


// Realizamos las inscripciones.

controlador.inscribir("Marta Solís", 3);

controlador.inscribir("Jorge Vega", 4);

controlador.inscribir("Elena Ruiz", 2);


// Mostramos el resultado final.
controlador.actualizar();

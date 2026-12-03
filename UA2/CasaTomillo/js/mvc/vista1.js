//! VISTA MUESTRA LOS MENSAJES DE LAS CONSULTAS ENTRE EL CONTROLADOR A MODELO
//! VISTA.JS

class VistaGrupo {

    mostrar(grupo){
        console.log(`${grupo.taller} - ${grupo.ocupados()} de 8`);

        grupo.lista.forEach((lista) => {
        console.log(`${lista.nombre}: ${lista.personas}`);
        
    });
        
    };
error(texto) {

        console.error(texto);
    }
    
}
//! PRACTICA DEL DOM CON EL PELUCA

//* COMO LLEGAR AL ELEMENTO ID  = TITULO
const titulo = document.getElementById("titulo");

console.log(titulo.textContent);

//* CAMBIAR EL TEXTO DE UN ELEMENTO CON TEXTCONTENT

titulo.textContent = "HOLA MUNDO";

console.log(titulo.textContent);

//* CAMBIAR EL CONTENIDO DEL ELEMENTO EN EL HTML DENTRO DE ID TITULO

titulo.innerHTML = "<h4>Uso de innerHTML</h4>"

//* Crear un elemento nuevo COCINA ITALIANA, Debajo de la línea anterior

//* PASO 1 PARA CREAR UN ELEMENTO UBICARSE DONDE CREARLO SIEMPRE EL PAPA DE DONDE VOY A CREARLO

const tallerNuevo = document.getElementById("talleres");

//* PASO 2 CREAR EL ELEMENTO CON CREATE ELEMENT
const tNuevo = document.createElement("article");

//* PASO 3 AGREGAR EL CONTENIDO QUE DESEAMOS CON EL TEXTCONTENT
tNuevo.textContent = "";

//* PASO 4 AGREGAR EL ELEMENTO O NODO AL HTML
tallerNuevo.append(tNuevo);

//* SE REPITE PASO 2 CREAR EL ELEMENTO CON CREATE ELEMENT
const tituloNuevo = document.createElement("h3");
const precioNuevo = document.createElement("p");

//* SE REPITE PASO 3 AGREGAR EL CONTENIDO QUE DESEAMOS CON EL TEXTCONTENT
tituloNuevo.textContent = "Cocina Italiana";
precioNuevo.textContent = "¢45000";

//* SE REPITE PASO 4 AGREGAR EL ELEMENTO O NODO AL HTML
tNuevo.append(tituloNuevo, precioNuevo);


//! CLASSNAME AGREGA PERO BORRA LO QUE YA EXISTE
tNuevo.className = "curso";

//! CLASSLIST AGREGA, ELIMINA, VERIFICA O CAMBIA ESTADO LO QUE YA EXISTA
tNuevo.classList.add("especial");

tNuevo.classList.add("nuevo")	        //* Agrega nuevo.
tNuevo.classList.remove("destacado")	//* Elimina destacado.
tNuevo.classList.contains("curso")	    //* Devuelve true.
tNuevo.classList.toggle("activo")	    //* Agrega activo si no existe; si existe, lo elimina.

console.log("La clase DESTACADO EXISTE en el nodo?" ,tNuevo.classList.contains("destacado"));       //* VERIFICAMOS SI UNA CLASE EXISTE DENTRO EN EL NODO

//* TOGGLE FUNCIONA COMO UN INTERRUPTOR DE LUZ 
//* SI NO EXISTE ACTIVO, LA AGREGA
//* SI YA EXISTE ACTIVO, LA ELIMINA

console.log(tNuevo.classList.toggle("tomela"));
console.log(tNuevo.classList.toggle("activo"));
console.log(tNuevo.classList.toggle("activo"));



//* TARJETA EXTRA DE TALLER Y PRECIO
const tarjetaFoto = document.createElement("article");  //* NOS UBICAMOS DONDE QUEREMOS CREAR LA NUEVA TARJETA

//* AGREGAMOS LAS CLASES
tarjetaFoto.className = "curso";
tarjetaFoto.classList.add("destacado");

//* CREAMOS LAS 2 ETIQUETAS NUEVAS H3 Y P
const tituloFoto = document.createElement("h3");
const precioFoto = document.createElement("p");

//* COLOCAR EL CONTENIDO
tituloFoto.textContent = "Fotografia gastronomica";
precioFoto.textContent = "¢50.000";


//* METER EL CONTENIDO NUEVO EN EL HTML
tarjetaFoto.append(tituloFoto, precioFoto);
tallerNuevo.append(tarjetaFoto);


const articulo2 = document.createElement("article");
const titulo2 = document.createElement("h3");
const parrafo2 = document.createElement("p");

titulo2.textContent = "Diseño de pasteles";
parrafo2.textContent = "¢35.000";
articulo2.className = "curso";

articulo2.append(titulo2, parrafo2);
tallerNuevo.append(articulo2);
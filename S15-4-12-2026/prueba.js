//! 1-GET ELEMENT BY ID PODEMOS VER SUS PROPIEDADES COMPLETAS

const titulo = document.getElementById("titulo");

titulo.textContent = "Hola cambié el valor"
            //* HTML   -     ID
console.log(titulo.textContent);


//! 2-GET ELEMENTS BY CALSSNAME SIRVE PARA CONTAR
const tituloClase = document.getElementsByClassName("tituloClase")

console.log(tituloClase.textContent);


//! 3-GET ELEMENT BY NAME SOLO SIRVE PARA INPUT 
const nivel = document.getElementsByName("nivel");

console.log(nivel.length);

nivel.forEach((n) => {console.log(n.value);
})


//! 4-GET ELEMENTS BY TAGNAME
const parrafos = document.getElementsByTagName("p");

console.log(parrafos.length);


//! 5-QUERY SELECTOR.
const selector = document.querySelector("#titulo3");
const precio = document.querySelector(".precio");

console.log(selector);


//! 6-QUERY SELECTOR ALL
const precios = document.querySelectorAll(".precio");

/* console.log(precios.length);
precios.forEach((p) => {console.log(p.textContent);
}); */


//! INNER HTML
const inner = document.body.children[3].hidd;
console.log("ESTOY AQUI",inner);

inner.innerHTML = "<strong>Nuevo texto</strong>";

//! CREATE ELEMENT
const decoracion = document.createElement("li");

decoracion.textContent = "Decoracion";

const listaPrueba = document.getElementById("talleres");

listaPrueba.append(decoracion);


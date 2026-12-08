// S10 · Ejercicio 5 · ¿Qué muestra?
// Ejecuta las siete expresiones del ejercicio y muestra sus resultados.

console.log("1.", document.getElementById("titulo").textContent);
console.log("2.", document.getElementsByClassName("plato").length);
console.log("3.", document.querySelector(".plato").textContent);
console.log("4.", document.querySelectorAll("li")[1].textContent);
console.log("5.", document.getElementById("precio").parentElement.tagName);

// Se modifica el contenido del párrafo completo.
// El span con id="precio" que estaba dentro se elimina.
const p = document.querySelector("p");
p.innerHTML = "Precio: <strong>₡5 000</strong>";

console.log("6.", p.textContent);
console.log("7.", document.getElementById("precio"));

// S13 · ¿Qué muestra? Ejecuta las siete predicciones en orden.
const c = document.getElementById("caja");

// 1. El color viene del CSS, no del atributo style: devuelve "".
console.log('1. c.style.color antes de asignar:', JSON.stringify(c.style.color));

// 2. Después de escribirlo con JavaScript, style.color devuelve "red".
c.style.color = "red";
console.log("2. c.style.color después de asignar red:", c.style.color);

// 3. La clase no existe todavía: toggle la agrega y devuelve true.
console.log('3. c.classList.toggle("activa"):', c.classList.toggle("activa"));

// 4. La clase se encuentra en el elemento.
console.log('4. c.classList.contains("activa"):', c.classList.contains("activa"));

// 5. La segunda llamada quita la clase y devuelve false.
console.log('5. c.classList.toggle("activa") otra vez:', c.classList.toggle("activa"));

// 6. add no duplica una clase ya presente.
c.classList.add("x");
c.classList.add("x");
console.log("6. c.className después de add x dos veces:", c.className);

// 7. display:none oculta el párrafo, pero no lo elimina del DOM.
// body tiene dos hijos: el párrafo y este elemento script.
c.style.display = "none";
console.log("7. document.body.children.length después de ocultar:", document.body.children.length);

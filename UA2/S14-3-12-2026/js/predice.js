// S14 · Ejercicio 5 · Comprobar las seis predicciones de estados.

const a = document.getElementById("a");
const b = document.getElementById("b");
const c = document.getElementById("c");
const s = document.getElementById("s");
const btn = document.getElementById("btn");

let cambios = 0;
let clics = 0;

// Escucha change antes de modificar checked desde JavaScript.
c.addEventListener("change", () => {
  cambios += 1;
});

btn.addEventListener("click", () => {
  clics += 1;
});

// 1. El radio A aparece marcado en el HTML.
console.log("1. a.checked al cargar:", a.checked);

// 2. Marcar B desmarca automáticamente A porque comparten name="t".
b.checked = true;
console.log("2. a.checked después de b.checked = true:", a.checked);

// 3. El primer option es el seleccionado inicialmente.
console.log("3. s.value al cargar:", s.value);
console.log("3. s.selectedIndex al cargar:", s.selectedIndex);

// 4. "z" no coincide con ningún option; el select queda sin opción seleccionada.
s.value = "z";
console.log('4. s.value después de s.value = "z":', JSON.stringify(s.value));
console.log('4. s.selectedIndex después de s.value = "z":', s.selectedIndex);

// 5. Cambiar checked por código no dispara el evento change.
c.checked = true;
console.log("5. c.checked después de c.checked = true:", c.checked);
console.log("5. cantidad de eventos change:", cambios);

// 6. Un botón disabled no ejecuta el evento click al llamar btn.click().
btn.click();
console.log("6. cantidad de eventos click en botón disabled:", clics);

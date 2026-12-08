// S15 · Ejercicio 4 · Comprobar las siete predicciones.
// Se guarda n como texto "7", tal como indica la consigna.

const o = { a: 1, b: "dos" };
localStorage.setItem("n", "7");

// 1. stringify convierte el objeto en una cadena JSON.
console.log('1. JSON.stringify({ a: 1, b: "dos" }):',
  JSON.stringify({ a: 1, b: "dos" }));

// 2. El resultado de stringify siempre es texto (string).
console.log("2. typeof JSON.stringify(o):", typeof JSON.stringify(o));

// 3. parse convierte el texto JSON en objeto; x vale 5 y 5 + 1 = 6.
console.log('3. JSON.parse(\'{"x": 5}\').x + 1:',
  JSON.parse('{"x": 5}').x + 1);

// 4. getItem devuelve el texto "7"; + 1 concatena y produce "71".
console.log('4. localStorage.getItem("n") + 1:',
  localStorage.getItem("n") + 1);

// 5. Number convierte "7" en número; 7 + 1 = 8.
console.log('5. Number(localStorage.getItem("n")) + 1:',
  Number(localStorage.getItem("n")) + 1);

// 6. Una clave inexistente devuelve null.
localStorage.removeItem("nada");
console.log('6. localStorage.getItem("nada"):',
  localStorage.getItem("nada"));

// 7. stringify convierte el vector en una cadena JSON.
console.log('7. JSON.stringify([1, "a", true]):',
  JSON.stringify([1, "a", true]));

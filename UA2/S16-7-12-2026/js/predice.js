// S16 · Ejercicio 4 · Comprobar las siete predicciones de métodos de vectores.

const v = [5, 12, 8, 3];

console.log("1. v.find((x) => x > 6):", v.find((x) => x > 6));
console.log("2. v.filter((x) => x > 6):", v.filter((x) => x > 6));
console.log("3. v.map((x) => x * 2):", v.map((x) => x * 2));
console.log("4. v.reduce((s, x) => s + x, 0):", v.reduce((s, x) => s + x, 0));
console.log("5. v.find((x) => x > 20):", v.find((x) => x > 20));
console.log("6. v.slice().sort((a, b) => a - b):", v.slice().sort((a, b) => a - b));
console.log("7. v después de la operación 6:", v);

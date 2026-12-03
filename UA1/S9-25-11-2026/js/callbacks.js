
// callbacks.js
// Versión utilizando métodos de arrays (callbacks).

console.log("— Con callbacks —");

// 1. LISTAR LOS TALLERES CON forEach()

// forEach recorre cada curso.
// c representa el objeto del curso.
// i representa su posición dentro del vector.

cursos.forEach((c, i) => {
    console.log(`${i + 1}. ${c.nombre}`);
});


// 2. SUMAR LA MATRÍCULA CON map()

// map crea un nuevo vector.
// A cada precio le suma 10000 de matrícula.

const conMatricula2 = cursos.map((c) => {
    return c.precio + 10000;
});

// Mostramos los precios resultantes separados por comas.
console.log(`Con matrícula: ${conMatricula2.join(", ")}`);


// 3. FILTRAR LOS CURSOS INICIALES CON filter() Y map()

// filter selecciona solamente los cursos de nivel Inicial.

const iniciales2 = cursos.filter((c) => c.nivel === "Inicial").map((c) => c.nombre);// map extrae únicamente el nombre de cada curso.


// Mostramos los nombres separados por comas.
console.log(`Inicial: ${iniciales2.join(", ")}`);

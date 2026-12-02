# Cuestionario de Repaso: El DOM y sus Selectores

**Instrucciones:** Resuelve las 7 preguntas de selección única y las 3 de respuesta corta antes de desplegar la sección de respuestas al final.

---

### Parte I: Selección Única (7 preguntas)

**1. Tienes una página con cuatro tarjetas `<article class="tarjeta">`. Si ejecutas `const x = document.querySelector(".tarjeta");`, ¿qué almacena la variable `x`?**
* A) Una lista (`NodeList`) con las cuatro tarjetas.
* B) Únicamente la primera tarjeta que aparece en el HTML.
* C) Un error de sintaxis porque falta usar `querySelectorAll`.
* D) El texto interno de las cuatro tarjetas concatenado.

**2. Colocas `<script src="js/app.js"></script>` dentro de la etiqueta `<head>` sin el atributo `defer`. Al abrir la consola (F12), aparece `Uncaught TypeError: Cannot read properties of null (reading 'textContent')`. ¿Cuál es la causa real?**
* A) El archivo `app.js` está mal enlazado en la carpeta.
* B) Se escribió el símbolo `#` dentro de `getElementById`.
* C) El navegador ejecutó el JavaScript antes de leer y construir los elementos del `<body>`.
* D) La propiedad `textContent` solo funciona dentro de funciones flecha.

**3. Observa el siguiente código:**
```javascript
const parrafos = document.getElementsByTagName("p");
parrafos.forEach((p) => console.log(p.textContent));
```
**¿Qué ocurrirá al ejecutarlo en el navegador?**
* A) Imprimirá el texto de todos los párrafos en consola.
* B) Lanzará un `TypeError: parrafos.forEach is not a function` porque devuelve una `HTMLCollection`.
* C) Devolverá `undefined` sin mostrar nada en consola.
* D) Imprimirá únicamente el primer párrafo de la página.

**4. Necesitas seleccionar el elemento `<header id="cabecera">` usando `getElementById`. ¿Cuál es la sintaxis correcta?**
* A) `document.getElementById("#cabecera")`
* B) `document.getElementById(".cabecera")`
* C) `document.getElementById("cabecera")`
* D) `document.getElementById("header#cabecera")`

**5. En el ejercicio del árbol de nodos (`UA2/S10/arbol/index.html`), el `<body>` contiene un `<h1>`, un `<p>`, un `<ul>` y al final un `<script src="js/arbol.js"></script>`. ¿Qué valor devuelve `document.body.children.length`?**
* A) `3`, porque las etiquetas `<script>` no forman parte del DOM.
* B) `4`, porque `<script>` también es un nodo hijo directo de `<body>`.
* C) `7`, porque cuenta también los tres `<li>` internos de la lista.
* D) `2`, porque solo cuenta encabezados y párrafos.

**6. Ejecutas las siguientes instrucciones sobre un párrafo `<p id="precio">Precio: <span id="valor">₡4 500</span></p>`:**
```javascript
const p = document.querySelector("#precio");
p.innerHTML = "Precio: <strong>₡5 000</strong>";
console.log(document.getElementById("valor"));
```
**¿Qué mostrará la consola en esa última línea?**
* A) `<span id="valor">₡4 500</span>`
* B) `"₡5 000"`
* C) `null`, porque `innerHTML` reemplazó todo el contenido anterior del párrafo (incluyendo el `<span>`).
* D) `undefined`, porque `getElementById` no busca dentro de párrafos.

**7. En un formulario tienes tres botones de opción (`<input type="radio" name="nivel" value="basica">`). ¿Qué combinación permite obtener todos los controles del grupo y leer el dato interno de cada uno?**
* A) `document.getElementsByName("nivel")` y la propiedad `.value`
* B) `document.querySelector(".nivel")` y la propiedad `.textContent`
* C) `document.getElementsByClassName("nivel")` y la propiedad `.innerHTML`
* D) `document.getElementById("nivel")` y la propiedad `.tagName`

---

### Parte II: Respuesta Corta (3 preguntas)

**8. ¿Qué diferencia visual verá el usuario en la página si ejecutas `titulo.textContent = "<em>Hola</em>"` frente a `titulo.innerHTML = "<em>Hola</em>"`?**

**9. Escribe las tres líneas de código necesarias (en orden) para crear un elemento `<li>`, asignarle el texto `"Feriados: cerrado"` e insertarlo al final de una lista guardada en la constante `horario`.**

**10. En el patrón MVC visto en Casa Tomillo (`vista.js`), ¿por qué se ejecuta `lista.innerHTML = "";` antes de recorrer el arreglo de inscritos para crear los `<li>`?**

---

<details>
<summary><b>Ver respuestas</b></summary>

### Respuestas Parte I: Selección Única
1. **B)** `querySelector` devuelve únicamente el **primer** nodo que coincide con el selector CSS.
2. **C)** El navegador lee de arriba hacia abajo; si el `<script>` está en `<head>` sin `defer`, corre antes de que existan los nodos del `<body>` y los selectores devuelven `null`.
3. **B)** `getElementsByTagName` devuelve una `HTMLCollection`, la cual no posee el método `.forEach()` (debe recorrerse con `for...of` o usar `querySelectorAll`).
4. **C)** `getElementById` recibe el identificador como texto plano, **sin** `#`.
5. **B)** `4`, ya que `<script>` es un elemento HTML hijo directo de `<body>`.
6. **C)** `null`. Al asignar un nuevo `innerHTML` al párrafo padre, todo su contenido HTML previo (incluido `<span id="valor">`) fue destruido y reemplazado.
7. **A)** `document.getElementsByName("nivel")` agrupa los controles por su atributo `name` y `.value` lee el valor que envía cada opción.

### Respuestas Parte II: Respuesta Corta
8. Con `textContent` el usuario verá literalmente las etiquetas escritas en pantalla (`<em>Hola</em>`). Con `innerHTML` el navegador interpreta la etiqueta y muestra la palabra *Hola* en letra cursiva.
9. 
```javascript
const li = document.createElement("li");
li.textContent = "Feriados: cerrado";
horario.append(li);
```
10. Para vaciar/limpiar la lista HTML anterior antes de volver a dibujarla, evitando que los inscritos previos se dupliquen cada vez que se actualiza la vista.

</details>

---
*Greivin Montero Contreras · CSTI12004 · UA2 · Sesión 10 · 26/11/2026*
# Sesión 10 · El DOM: árbol de nodos, selectores y manipulación

**Estudiante:** Greivin Montero Contreras  
**Curso:** CSTI12004 · Programación web en el entorno cliente  
**Unidad:** UA2 · Manipulación del DOM e interactividad web  
**Fecha de la clase:** jueves 26 de noviembre de 2026  
**Proyecto de práctica:** Academia de cocina · Casa Tomillo

---

## 1. ¿Qué aprendimos en esta sesión?

El objetivo fue aprender cómo JavaScript puede localizar elementos de una página HTML, consultar su información y modificar su contenido. Hasta ahora utilizábamos `console.log()` para mostrar información en la consola. Con el DOM podemos modificar la página que ve la persona usuaria.

## 2. ¿Qué es el DOM?

DOM significa **Document Object Model** (Modelo de objetos del documento). Es la representación de la página HTML como objetos o nodos que JavaScript puede consultar y modificar.

Podemos imaginar el DOM como un árbol. Cada elemento ocupa una posición y puede relacionarse con otros elementos.

### 2.1. Relaciones dentro del árbol

- **Padre:** elemento que contiene directamente a otro.
- **Hijo:** elemento que está directamente dentro de otro.
- **Hermanos:** elementos que comparten el mismo padre.
- **Raíz:** el elemento `<html>` es la raíz de los elementos del documento.
- **Hoja:** nodo que no tiene hijos.

Ejemplo:

```html
<body>
    <header id="cabecera">
        <h1>Mi página</h1>
    </header>
    <main id="contenido">
        <section id="talleres">
            <article class="curso">
                <h2>Repostería</h2>
                <p>₡35 000</p>
            </article>
        </section>
    </main>
    <footer id="pie">Derechos reservados</footer>
    <script src="js/app.js"></script>
</body>
```

En este ejemplo, `header`, `main`, `footer` y `script` son hijos de `body` y hermanos entre sí. `section#talleres` es el padre directo de `article.curso`, y `h2` y `p` son hijos del artículo.

**Importante:** si el `<script>` está dentro de `<body>`, también cuenta como uno de sus hijos.

### 2.2. Propiedades para recorrer el árbol

| Propiedad | ¿Para qué sirve? | Ejemplo |
|---|---|---|
| `document.documentElement` | Obtiene el elemento raíz `<html>`. | `document.documentElement` |
| `document.body` | Obtiene el elemento `<body>`. | `document.body` |
| `children` | Obtiene los elementos hijos directos. | `cuerpo.children` |
| `parentElement` | Sube al elemento padre directo. | `articulo.parentElement` |
| `firstElementChild` | Obtiene el primer hijo elemento. | `seccion.firstElementChild` |
| `children.length` | Cuenta los hijos elemento. | `cuerpo.children.length` |
| `tagName` | Devuelve el nombre de la etiqueta en mayúsculas. | `hijo.tagName` |

Ejemplo:

```javascript
const cuerpo = document.body;

// Recorre los hijos directos de body.
for (const hijo of cuerpo.children) {
    console.log(hijo.tagName);
}
```

Para subir desde un elemento hasta su padre:

```javascript
const articulo = document.querySelector(".curso");
console.log(articulo.parentElement);
```

Para obtener el primer hijo de un elemento:

```javascript
const seccion = document.getElementById("talleres");
console.log(seccion.firstElementChild);
```

**Consejo:** las posiciones comienzan en cero. `children[0]` es el primer hijo y `children[1]` es el segundo. Los selectores suelen ser más resistentes que las posiciones cuando cambia el orden del HTML.

---

## 3. Los seis selectores del DOM

Un selector permite localizar uno o varios elementos del documento.

| Necesito buscar… | Método | ¿Qué devuelve? | Cómo se escribe |
|---|---|---|---|
| Un elemento por ID | `getElementById()` | Un nodo o `null` | `getElementById("titulo")` |
| Elementos por clase | `getElementsByClassName()` | `HTMLCollection` | `getElementsByClassName("curso")` |
| Elementos por etiqueta | `getElementsByTagName()` | `HTMLCollection` | `getElementsByTagName("section")` |
| Elementos por atributo `name` | `getElementsByName()` | `NodeList` | `getElementsByName("modalidad")` |
| El primer elemento que coincide con CSS | `querySelector()` | Un nodo o `null` | `querySelector(".curso")` |
| Todos los elementos que coinciden con CSS | `querySelectorAll()` | `NodeList` | `querySelectorAll(".curso")` |

### 3.1. Diferencia entre ID, clase y selector CSS

```javascript
// getElementById: el nombre del ID se escribe sin #.
const titulo = document.getElementById("titulo");

// querySelector: utiliza un selector CSS, por eso lleva #.
const titulo2 = document.querySelector("#titulo");

// getElementsByClassName: el nombre de la clase se escribe sin punto.
const cursos = document.getElementsByClassName("curso");

// querySelector: utiliza CSS, por eso la clase lleva punto.
const primerCurso = document.querySelector(".curso");
```

Reglas para recordar:

- ID con `getElementById`: `"titulo"`, sin `#`.
- ID con `querySelector`: `"#titulo"`, con `#`.
- Clase con `getElementsByClassName`: `"curso"`, sin punto.
- Clase con `querySelector`: `".curso"`, con punto.
- Etiqueta HTML: `"h1"`, `"section"`, `"article"`, etc.

### 3.2. Seleccionar el primero o seleccionar todos

```javascript
// Devuelve solamente el primer elemento con la clase curso.
const primerCurso = document.querySelector(".curso");

// Devuelve todos los elementos que tienen la clase curso.
const todosLosCursos = document.querySelectorAll(".curso");
```

`querySelector()` devuelve un solo elemento. `querySelectorAll()` devuelve una colección `NodeList`.

### 3.3. Colecciones: HTMLCollection y NodeList

| Colección | Métodos que la devuelven | Forma de recorrerla |
|---|---|---|
| `HTMLCollection` | `getElementsByClassName()` y `getElementsByTagName()` | `for...of` |
| `NodeList` | `querySelectorAll()` y `getElementsByName()` | `forEach()` o `for...of` |

Ejemplo con `HTMLCollection`:

```javascript
const cursos = document.getElementsByClassName("curso");

for (const curso of cursos) {
    console.log(curso.textContent);
}
```

Ejemplo con `NodeList`:

```javascript
const titulos = document.querySelectorAll(".curso-titulo");

titulos.forEach((titulo) => {
    console.log(titulo.textContent);
});
```

Para conocer cuántos elementos contiene una colección, usamos `length`:

```javascript
console.log(cursos.length);
```

Para acceder a una posición concreta:

```javascript
console.log(cursos[0]); // Primer elemento.
console.log(cursos[1]); // Segundo elemento.
console.log(cursos[2]); // Tercer elemento.
```

**Recuerda:** JavaScript empieza a contar las posiciones desde cero.

### 3.4. `getElementsByName()` y los formularios

Los controles de un formulario pueden compartir el mismo atributo `name`. Por ejemplo, varios botones de opción pueden pertenecer al grupo `name="modalidad"`.

```javascript
const modalidades = document.getElementsByName("modalidad");

modalidades.forEach((opcion) => {
    console.log(opcion.value);
});
```

La propiedad `value` permite consultar el valor del control. Ese valor puede ser diferente del texto visible para la persona usuaria.

### 3.5. ¿Por qué aparece `null`?

Una búsqueda puede devolver `null` cuando:

- El ID está escrito incorrectamente.
- Se escribió `#` dentro de `getElementById()`.
- El script se ejecutó antes de que el HTML estuviera disponible.

Para evitar que JavaScript busque elementos antes de que existan:

1. Coloca el `<script>` al final de `<body>`, o
2. Utiliza el atributo `defer` cuando el script está en el `<head>`.

```html
<head>
    <script src="js/app.js" defer></script>
</head>
```

Si aparece un error al intentar leer una propiedad de `null`, revisa primero el selector y el momento en que se carga el script.

---

## 4. Leer y modificar contenido

Dos propiedades importantes para trabajar con el contenido de los elementos son `textContent` e `innerHTML`.

### 4.1. `textContent`: trabajar con texto

Permite leer el texto de un elemento o reemplazarlo.

```javascript
const titulo = document.getElementById("titulo");

// Leer el texto.
console.log(titulo.textContent);

// Reemplazar el texto.
titulo.textContent = "Bienvenidos a la Academia de cocina";
```

Cuando asignamos un nuevo valor, el texto anterior se sustituye. Si escribimos etiquetas HTML dentro de `textContent`, se muestran literalmente como texto:

```javascript
titulo.textContent = "<strong>Bienvenidos</strong>";
```

La página mostrará los caracteres `<strong>` y `</strong>`; no aplicará la negrita.

### 4.2. `innerHTML`: trabajar con contenido HTML

Permite leer o reemplazar el contenido interno de un elemento interpretando las etiquetas HTML.

```javascript
titulo.innerHTML = "Cursos de <strong>cocina</strong>";
```

En este caso, el navegador interpreta `<strong>` y muestra la palabra «cocina» en negrita.

### 4.3. Diferencia principal

| `textContent` | `innerHTML` |
|---|---|
| Trabaja con texto. | Trabaja con contenido HTML. |
| No interpreta etiquetas HTML. | Interpreta etiquetas HTML. |
| Las etiquetas se muestran como texto literal. | Las etiquetas se convierten en elementos HTML. |
| Al asignar un valor, reemplaza el contenido interno por texto. | Al asignar un valor, reemplaza el contenido interno por el HTML indicado. |

**Precaución de seguridad:** cuando mostramos texto escrito por una persona usuaria, es preferible utilizar `textContent`. Utiliza `innerHTML` únicamente con contenido HTML propio y confiable, porque interpretar contenido no confiable puede introducir código no deseado.

---

## 5. Crear y agregar elementos

Para crear contenido nuevo desde JavaScript usamos `document.createElement()` y `append()`.

La secuencia esencial es: **CREAR → LLENAR → AGREGAR**.

### 5.1. Crear un elemento con `createElement()`

```javascript
const nuevo = document.createElement("li");
```

Esto crea un elemento `<li>`, pero todavía no aparece en la página.

### 5.2. Llenar el elemento

```javascript
nuevo.textContent = "Feriados: cerrado";
```

### 5.3. Agregarlo con `append()`

```javascript
const horario = document.querySelector(".lista-simple");

const nuevo = document.createElement("li");
nuevo.textContent = "Feriados: cerrado";

horario.append(nuevo);
```

`append()` incorpora el elemento como último hijo del contenedor.

Regla para recordar:

```javascript
PADRE.append(HIJO);
```

Primero escribimos el contenedor y después el elemento que queremos introducir.

### 5.4. Crear una tarjeta con varios elementos

```javascript
const seccionTalleres = document.getElementById("talleres");

// Crear los elementos.
const articulo = document.createElement("article");
const tituloNuevo = document.createElement("h3");
const precioNuevo = document.createElement("p");

// Llenar los elementos.
tituloNuevo.textContent = "Cocina italiana";
precioNuevo.textContent = "₡45 000";

// Agregar los hijos al artículo.
articulo.append(tituloNuevo, precioNuevo);

// Agregar el artículo a la sección.
seccionTalleres.append(articulo);
```

### 5.5. Vaciar un contenedor

Si necesitamos quitar el contenido interno de un contenedor antes de volver a llenarlo:

```javascript
contenedor.innerHTML = "";
```

---

## 6. Ampliación de refuerzo: clases CSS y eliminación

En el material de refuerzo de la Sesión 10 también se trabajaron propiedades y métodos para asignar, consultar y quitar clases CSS, además de eliminar elementos del DOM.

| Propiedad o método | ¿Para qué sirve? | Ejemplo |
|---|---|---|
| `className` | Asigna o reemplaza las clases del elemento. | `articulo.className = "curso"` |
| `classList.add()` | Agrega una clase sin quitar las existentes. | `articulo.classList.add("destacado")` |
| `classList.remove()` | Quita una clase. | `articulo.classList.remove("curso")` |
| `classList.contains()` | Comprueba si tiene una clase; devuelve `true` o `false`. | `articulo.classList.contains("destacado")` |
| `classList.toggle()` | Agrega la clase si falta o la quita si ya existe. | `articulo.classList.toggle("activo")` |
| `remove()` | Elimina el elemento del DOM. | `articulo.remove()` |

Ejemplo:

```javascript
articulo.className = "curso";
articulo.classList.add("destacado");

console.log(articulo.classList.contains("destacado"));

articulo.classList.remove("curso");
articulo.classList.toggle("activo");
```

Para eliminar un elemento:

```javascript
precioNuevo.remove(); // Elimina solamente el párrafo del precio.
articulo.remove();    // Elimina el artículo completo y sus hijos del DOM.
```

Si eliminamos un elemento padre, también dejan de aparecer sus hijos en la página.

---

## 7. Relación con MVC: modificar la Vista

En la práctica autónoma de Casa Tomillo se retomó la miniaplicación de la Sesión 9. El objetivo fue modificar solamente la **Vista** para mostrar en `contacto.html` la información del grupo en formación.

La sección HTML debía contener:

- Una sección con `id="grupo"`.
- Un párrafo con `id="estado-grupo"`.
- Una lista con `id="lista-grupo"`.
- Un párrafo con `id="aviso-grupo"`.

En la función `mostrar(grupo)`, la Vista debía:

1. Mostrar el estado en `#estado-grupo`.
2. Vaciar `#lista-grupo`.
3. Agregar un elemento `<li>` por cada inscripción.
4. Mostrar el nombre y la cantidad de personas en negrita.

En la función `error(texto)`, debía mostrar el mensaje en `#aviso-grupo` y en la consola.

**Regla de la práctica:** no modificar el modelo, el controlador ni `grupo.js`. El cambio solicitado corresponde a la Vista.

---

## 8. Práctica autónoma INA: El DOM de Casa Tomillo

La práctica autónoma de la Sesión 10 contiene cinco ejercicios.

### Ejercicio 1. El árbol de nodos

**Ubicación:** `UA2/S10/arbol/`

Crear una página con:

- Un `<h1>`: «Talleres de la semana».
- Un `<p>`: «Casa Tomillo · Barrio Amón».
- Una lista `<ul>` con tres `<li>`: Cocina de la casa, Panadería y Repostería.
- Un script `js/arbol.js` al final de `<body>`.

Dibujar el árbol de `body` y utilizar JavaScript para mostrar la cantidad de hijos de `body`, el `tagName` de cada hijo, la cantidad de hijos de `ul`, el texto del primer `<li>` y el padre de `ul`.

**Resultados esperados:** `body` tiene cuatro hijos (`H1`, `P`, `UL` y `SCRIPT`); la lista contiene tres talleres; el primero es «Cocina de la casa» y el padre de `ul` es `BODY`.

### Ejercicio 2. Las tarjetas de la portada

**Ubicación:** `casa-tomillo/js/propuestas.js`

Utilizar cuatro selectores distintos en la sección «Lo que ofrecemos»:

- `getElementById()` para localizar la sección.
- `getElementsByClassName()` para contar las tarjetas.
- `querySelectorAll()` para mostrar los títulos.
- `getElementsByTagName()` para contar los párrafos de la sección.

Además, usar `innerHTML` en el primer `.tarjeta-dato` para poner el precio en negrita y usar `createElement()` y `append()` para agregar un aviso de matrícula al final de la sección.

**Resultados esperados:** tres tarjetas; títulos «Cocina de la casa», «Panadería» y «Repostería»; siete párrafos en la sección.

### Ejercicio 3. La Vista del grupo

**Ubicación:** `casa-tomillo/js/mvc/vista.js` y `casa-tomillo/contacto.html`

Agregar la sección «Grupo en formación» y modificar la Vista para mostrar el estado, las inscripciones y los mensajes de error.

**Regla:** no modificar el modelo, el controlador ni `grupo.js`.

### Ejercicio 4. Los controles del formulario

**Ubicación:** `casa-tomillo/js/formulario.js`

Utilizar `getElementsByName()`, `getElementsByTagName()` y `querySelectorAll()` para consultar los controles del formulario.

**Resultados esperados:**

- Tres opciones de nivel.
- Valores: `ninguna`, `basica` y `avanzada`.
- Diez elementos `<input>` en la página.
- Tres talleres en la lista, sin contar la opción inicial «Seleccione…».
- Primer taller: «Cocina de la casa».

El checkbox del menú de la cabecera también cuenta como un `<input>`.

### Ejercicio 5. ¿Qué muestra?

**Ubicación:** `UA2/S10/predice/`

Crear una página con un `<h1 id="titulo">Menú del día</h1>`, una lista con dos platos («Olla de carne» y «Arroz con leche») y un párrafo con `<span id="precio">₡4 500</span>`.

Antes de ejecutar el código, predecir el resultado de estas expresiones:

```javascript
document.getElementById("titulo").textContent

document.getElementsByClassName("plato").length

document.querySelector(".plato").textContent

document.querySelectorAll("li")[1].textContent

document.getElementById("precio").parentElement.tagName
```

Después, seleccionar el párrafo y reemplazar su contenido:

```javascript
const p = document.querySelector("p");
p.innerHTML = "Precio: ₡5 000";
```

Finalmente, comprobar:

```javascript
p.textContent
document.getElementById("precio")
```

La idea es observar qué ocurre con el texto del párrafo y con el elemento `<span id="precio">` cuando se reemplaza el contenido interno del párrafo.

---

## 9. Errores frecuentes y cómo corregirlos

| Error o comportamiento | Causa probable | Qué revisar o corregir |
|---|---|---|
| La búsqueda devuelve `null`. | ID incorrecto, `#` en `getElementById()` o script ejecutado antes del HTML. | Revisar el selector y colocar el script al final de `body` o usar `defer`. |
| `TypeError` al leer una propiedad de `null`. | Se intentó utilizar un elemento que no se encontró. | Comprobar el ID, el selector y que el nodo exista. |
| `forEach is not a function`. | Se usó `forEach()` con una `HTMLCollection`. | Utilizar `for...of` o un método que devuelva `NodeList`, como `querySelectorAll()`. |
| Las etiquetas aparecen escritas. | Se usó `textContent` para insertar HTML. | Usar `innerHTML` solamente con contenido confiable. |
| El nuevo nodo no aparece. | Se creó el nodo, pero no se agregó al documento. | Utilizar `padre.append(nuevo)`. |

## 10. Cinco consejos importantes

1. **Identifica qué necesitas seleccionar.** Antes de escribir el método, decide si buscas un ID, una clase, una etiqueta, un `name` o un selector CSS.
2. **Distingue un elemento de una colección.** `getElementById()` devuelve un nodo; los métodos plurales pueden devolver colecciones.
3. **Recuerda que las posiciones empiezan en cero.** `coleccion[0]` es el primer elemento.
4. **Elige correctamente entre `textContent` e `innerHTML`.** Texto plano con `textContent`; HTML confiable con `innerHTML`.
5. **Al crear un nodo, no olvides agregarlo.** Recuerda: crear → llenar → agregar.

## 11. ¿Qué aprendí?

Aprendí a seleccionar, leer, modificar y crear elementos del DOM.

---

# 12. Cuestionario de repaso · Sesión 10

**Instrucciones:** intenta responder las preguntas sin consultar el solucionario. Hay preguntas de selección única, lectura de código y respuesta breve.

### Pregunta 1. Concepto

¿Qué es el DOM?

A. Un lenguaje de programación que sustituye a JavaScript.  
B. La representación del documento HTML como objetos o nodos que JavaScript puede consultar y modificar.  
C. Una hoja de estilos que organiza los colores de la página.  
D. Una base de datos que guarda los formularios.

### Pregunta 2. Árbol de nodos

Si un elemento `<article>` está directamente dentro de una sección `<section>`, ¿qué relación tiene la sección con el artículo?

A. Es su hermano.  
B. Es su hijo.  
C. Es su padre.  
D. Es la raíz del documento.

### Pregunta 3. Propiedades del DOM

¿Qué propiedad permite subir desde un elemento hasta su padre directo?

A. `children`  
B. `parentElement`  
C. `firstElementChild`  
D. `textContent`

### Pregunta 4. Selección por ID

¿Cuál es la forma correcta de buscar un elemento que tiene `id="titulo"` usando `getElementById()`?

A. `document.getElementById("#titulo")`  
B. `document.getElementById(".titulo")`  
C. `document.getElementById("titulo")`  
D. `document.querySelectorAll("titulo")`

### Pregunta 5. Selección por clase

Si hay cuatro elementos con `class="curso"`, ¿qué devuelve esta instrucción?

```javascript
const cursos = document.getElementsByClassName("curso");
```

A. Un solo elemento.  
B. Una colección `HTMLCollection` con los cuatro elementos.  
C. Una cadena con los nombres de las clases.  
D. Un valor booleano.

### Pregunta 6. Posiciones

Tenemos tres elementos en una colección, en este orden: Repostería, Panadería y Cocina tradicional. ¿Qué elemento representa `cursos[1]`?

A. Repostería.  
B. Panadería.  
C. Cocina tradicional.  
D. Los tres elementos.

### Pregunta 7. Colecciones

¿Cuál afirmación describe correctamente las colecciones?

A. `HTMLCollection` tiene `forEach()` y `NodeList` nunca lo tiene.  
B. `HTMLCollection` puede recorrerse con `for...of`; `NodeList` permite `forEach()` y `for...of`.  
C. Ninguna colección puede recorrerse con ciclos.  
D. Las dos colecciones representan siempre un único elemento.

### Pregunta 8. Contenido

¿Qué diferencia existe entre `textContent` e `innerHTML` al asignar la cadena `"<strong>Hola</strong>"`?

A. Ambos interpretan la etiqueta y muestran «Hola» en negrita.  
B. `textContent` muestra las etiquetas como texto; `innerHTML` las interpreta como HTML.  
C. `textContent` elimina el elemento y `innerHTML` no modifica nada.  
D. Ninguno permite modificar el contenido.

### Pregunta 9. Error `null`

Un script intenta encontrar un elemento por ID, pero recibe `null`. Menciona dos causas posibles y una forma de corregir el problema.

### Pregunta 10. Crear y agregar

Ordena correctamente los pasos para añadir un elemento nuevo a una lista:

- Agregarlo al contenedor con `append()`.
- Crear el elemento con `document.createElement()`.
- Colocarle contenido, por ejemplo con `textContent`.

### Pregunta 11. Lectura de código

Observa el código:

```javascript
const p = document.querySelector("p");
p.innerHTML = "Precio: ₡5 000";

console.log(p.textContent);
```

¿Qué texto se obtiene en la consola?

A. `Precio: ₡5 000`  
B. `<p>Precio: ₡5 000</p>`  
C. `null`  
D. El texto que tenía el párrafo antes del cambio.

### Pregunta 12. Aplicación con MVC

En la práctica de Casa Tomillo se solicitó mostrar el grupo en formación modificando solamente la Vista. ¿Qué archivos o partes debían mantenerse sin cambios según la instrucción de la práctica?

A. El modelo, el controlador y `grupo.js`.  
B. Solamente el archivo HTML.  
C. Todos los archivos JavaScript de la aplicación.  
D. La Vista y el modelo.

---

# 13. Solucionario · Consultar después de responder

<details>
<summary><strong>Mostrar respuestas y explicaciones</strong></summary>

### 1. Respuesta: B

El DOM es la representación del documento HTML como objetos o nodos. JavaScript puede localizar esos nodos, consultar sus propiedades y modificar la página.

### 2. Respuesta: C

La sección `<section>` contiene directamente al `<article>`. Por eso, la sección es el padre y el artículo es su hijo.

### 3. Respuesta: B

`parentElement` permite subir al elemento padre directo. `children` obtiene los hijos; `firstElementChild` obtiene el primer hijo.

### 4. Respuesta: C

`getElementById()` recibe el nombre del ID sin `#`: `document.getElementById("titulo")`. El `#` se utiliza cuando se escribe un selector CSS, por ejemplo con `querySelector("#titulo")`.

### 5. Respuesta: B

`getElementsByClassName()` devuelve una `HTMLCollection` con todos los elementos que tienen esa clase. En este caso, contiene cuatro elementos.

### 6. Respuesta: B

Las posiciones comienzan en cero: `cursos[0]` es Repostería, `cursos[1]` es Panadería y `cursos[2]` es Cocina tradicional.

### 7. Respuesta: B

`getElementsByClassName()` y `getElementsByTagName()` devuelven `HTMLCollection`, que se puede recorrer con `for...of`. `querySelectorAll()` y `getElementsByName()` devuelven `NodeList`, que permite `forEach()` o `for...of`.

### 8. Respuesta: B

`textContent` trata la cadena como texto y muestra literalmente `<strong>Hola</strong>`. `innerHTML` interpreta la etiqueta `<strong>` y muestra «Hola» en negrita.

### 9. Respuesta orientativa

Dos causas posibles:

- El ID está escrito incorrectamente o no coincide con el HTML.
- El script se ejecuta antes de que el navegador haya cargado el elemento.

Se puede corregir revisando el ID y colocando el `<script>` al final de `<body>` o usando `defer` en el `<head>`.

### 10. Orden correcto

1. Crear el elemento con `document.createElement()`.
2. Colocarle contenido, por ejemplo con `textContent`.
3. Agregarlo al contenedor con `append()`.

Ejemplo:

```javascript
const nuevo = document.createElement("li");
nuevo.textContent = "Feriados: cerrado";
lista.append(nuevo);
```

### 11. Respuesta: A

`p.textContent` devuelve el texto que contiene el párrafo. Después de reemplazar su contenido, el texto es `Precio: ₡5 000`.

### 12. Respuesta: A

La práctica indicaba modificar solo la Vista. Por eso debían mantenerse sin cambios el modelo, el controlador y `grupo.js`.

</details>

---

## 14. Autoevaluación

Marca cada indicador cuando puedas realizarlo sin depender de una solución paso a paso.

- [ ] Puedo explicar qué es el DOM y dibujar un árbol de nodos.
- [ ] Puedo identificar padres, hijos y hermanos.
- [ ] Puedo utilizar `parentElement`, `children` y `firstElementChild`.
- [ ] Puedo buscar un elemento por ID.
- [ ] Puedo buscar elementos por clase, etiqueta y `name`.
- [ ] Puedo utilizar `querySelector()` y `querySelectorAll()`.
- [ ] Distingo `HTMLCollection` de `NodeList`.
- [ ] Sé cuándo utilizar `for...of` y `forEach()`.
- [ ] Distingo `textContent` de `innerHTML`.
- [ ] Puedo crear un elemento con `createElement()` y agregarlo con `append()`.
- [ ] Puedo identificar errores comunes como `null` y `forEach is not a function`.
- [ ] Comprendo por qué la práctica de MVC de esta sesión modifica la Vista y mantiene el modelo y el controlador.

**Cierre de la Sesión 10:** JavaScript puede localizar los nodos del documento y actuar sobre ellos. Para recorrer la página, utilizamos las propiedades del árbol; para encontrar elementos, utilizamos selectores; para modificar contenido, distinguimos `textContent` e `innerHTML`; y para incorporar contenido nuevo, recordamos la secuencia **crear → llenar → agregar**.

# Cuestionario de Repaso · Sesión 13

**Módulo:** CSTI12004 Programación web en el entorno cliente  
**Unidad:** UA2 Manipulación del DOM e interactividad web  
**Tema:** Modificación de estilos con JavaScript (`style`, `classList` y transiciones)  
**Estudiante:** Greivin Montero Contreras  
**Fecha:** 02/12/2026  

---

### 1. ¿Cuál es la desventaja principal de modificar múltiples propiedades con `element.style` frente a usar `classList`?

<details>
<summary>Ver respuesta</summary>

Escribir propiedades individuales en JavaScript (`el.style.color`, `el.style.padding`, etc.) mezcla el diseño visual con la lógica del programa, obliga a repetir varias líneas tanto para aplicar el cambio como para revertirlo, y deja estilos en línea dentro del HTML. Con `classList`, todo el diseño permanece centralizado en el archivo CSS y JavaScript solo agrega o quita una clase en una sola línea.
</details>

---

### 2. ¿Por qué escribir `elemento.style.background-color = "red";` provoca un error en JavaScript y cómo debe escribirse correctamente?

<details>
<summary>Ver respuesta</summary>

Porque en JavaScript el guion `-` se interpreta como el operador matemático de resta, lo que produce un `SyntaxError` o `NaN`. Las propiedades CSS compuestas deben escribirse en formato **camelCase** (sin guion y con la segunda palabra en mayúscula): `elemento.style.backgroundColor = "red";`.
</details>

---

### 3. Tienes `<p id="caja" class="caja">Hola</p>` con la regla `.caja { color: green; }` definida en una etiqueta `<style>`. Si ejecutas `console.log(c.style.color);`, ¿qué se imprime en consola y por qué?

<details>
<summary>Ver respuesta</summary>

Imprime una cadena vacía `""`. Esto ocurre porque `element.style` **únicamente lee** los estilos que fueron escritos en línea (en el atributo `style="..."` del HTML o asignados previamente mediante JavaScript), nunca los que provienen de hojas de estilo CSS externas o bloques `<style>`.
</details>

---

### 4. ¿Cuándo conviene utilizar `element.style` en lugar de `element.classList`?

<details>
<summary>Ver respuesta</summary>

Conviene usar `element.style` únicamente cuando se necesita aplicar un **valor calculado dinámicamente** a partir de datos en tiempo de ejecución (por ejemplo, mover una posición exacta con `el.style.left = `${x}px`` o ajustar el ancho de una barra de progreso según un porcentaje). Para estados visuales fijos (error, seleccionado, oculto, completado), siempre debe preferirse `classList`.
</details>

---

### 5. Si ocultas una sección usando `seccion.style.display = "none";`, ¿se elimina ese nodo del árbol del DOM? ¿Cómo puedes restaurar su visualización original definida en el CSS?

<details>
<summary>Ver respuesta</summary>

No, el nodo sigue existiendo en el árbol del DOM (por ejemplo, `parentElement.children.length` mantiene la misma cantidad de hijos); simplemente deja de dibujarse y de ocupar espacio en pantalla. Para restaurar su visualización original definida en el CSS, se le asigna una cadena vacía: `seccion.style.display = "";`.
</details>

---

### 6. ¿Qué ocurre si ejecutas `caja.classList.add("activa")` dos veces seguidas sobre un elemento que inicialmente solo tenía la clase `"caja"`? ¿Qué devolverá `caja.className`?

<details>
<summary>Ver respuesta</summary>

El método `classList.add()` evita duplicados automáticamente; si la clase ya está presente en el elemento, no la vuelve a agregar. Por lo tanto, `caja.className` devolverá `"caja activa"` (con `"activa"` una sola vez).
</details>

---

### 7. ¿Qué hace `elemento.classList.toggle("resaltada")` y qué valor booleano devuelve?

<details>
<summary>Ver respuesta</summary>

Evalúa si el elemento tiene la clase `"resaltada"`: si **no** la tiene, la agrega y devuelve `true`; si **ya** la tiene, la elimina y devuelve `false`.
</details>

---

### 8. ¿Cómo funciona la variante de dos argumentos `estado.classList.toggle("grupo-lleno", lleno)` utilizada en la vista de *Casa Tomillo*?

<details>
<summary>Ver respuesta</summary>

El segundo argumento (`lleno`) es una condición booleana (`true` o `false`) que fuerza el estado de la clase: si `lleno` es `true`, se asegura de que la clase `"grupo-lleno"` quede puesta; si `lleno` es `false`, se asegura de quitarla. Esto reemplaza estructuras condicionales `if / else`.
</details>

---

### 9. En una tabla interactiva donde al hacer clic solo debe quedar **una fila seleccionada** a la vez, ¿cuál es el orden correcto de operaciones dentro del evento `click`?

<details>
<summary>Ver respuesta</summary>

Primero se debe recorrer toda la colección de filas con `.forEach()` para quitar la clase `"seleccionada"` de **todas** (`f.classList.remove("seleccionada")`), y inmediatamente después agregarla únicamente a la fila que recibió el clic (`fila.classList.add("seleccionada")`).
</details>

---

### 10. ¿Qué propiedad CSS se utiliza para que el cambio visual al agregar o quitar una clase con JavaScript ocurra de manera fluida y gradual?

<details>
<summary>Ver respuesta</summary>

Se utiliza la propiedad CSS **`transition`** definida en el selector base del elemento (por ejemplo, `transition: outline-color 0.3s, background-color 0.3s;`). De esta forma, el navegador anima automáticamente el cambio sin necesidad de escribir código de animación en JavaScript.
</details>

---

### 11. Agregaste correctamente la clase `"aviso-error"` con `classList.add()`, confirmaste en DevTools que el HTML tiene la clase, pero los colores de `estilos.css` siguen ganando sobre los de `interaccion.css`. ¿Cuál es la causa y cómo se soluciona?

<details>
<summary>Ver respuesta</summary>

La causa es el orden de cascada de las hojas de estilo en el `<head>`: `interaccion.css` fue enlazado **antes** que `estilos.css`. Se soluciona colocando la etiqueta `<link rel="stylesheet" href="css/interaccion.css">` **debajo** de `estilos.css` para que sus reglas sobrescriban las anteriores.
</details>

---

### 12. En una lista de tareas (`<ul id="pendientes">`) donde los ítems completados reciben la clase `.hecha`, ¿qué instrucción de una sola línea te permite contar cuántas tareas están completadas?

<details>
<summary>Ver respuesta</summary>

Utilizando un selector CSS compuesto dentro de `querySelectorAll` y leyendo su propiedad `.length`:
```javascript
const completadas = document.querySelectorAll("#pendientes li.hecha").length;
```
</details>
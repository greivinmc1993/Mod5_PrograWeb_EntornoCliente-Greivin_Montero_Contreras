# Cuestionario de Repaso: El DOM y sus Selectores

**Instrucciones:** Intenta responder cada pregunta mentalmente o en tu cuaderno antes de desplegar la sección de respuestas al final.

### Preguntas

1. **¿Por qué necesitamos utilizar el DOM si ya sabemos mostrar resultados mediante `console.log()`?**
2. **¿Cuál es la diferencia fundamental de sintaxis entre `document.getElementById("cabecera")` y `document.querySelector("#cabecera")`?**
3. **Si una página tiene tres tarjetas con la clase `tarjeta`, ¿qué devuelve exactamente `document.querySelector(".tarjeta")`?**
4. **¿Qué error ocurre en la consola si intentas ejecutar `.forEach()` directamente sobre el resultado de `document.getElementsByClassName("tarjeta")` y cómo puedes solucionarlo?**
5. **En un archivo HTML, si colocas `<script src="js/app.js"></script>` dentro del `<head>` sin el atributo `defer`, ¿qué devolverá `document.getElementById("titulo")` y por qué?**
6. **¿Qué diferencia visual vería el usuario en pantalla entre ejecutar `nodo.innerHTML = "<strong>₡45 000</strong>"` y `nodo.textContent = "<strong>₡45 000</strong>"`?**
7. **Menciona en orden los tres pasos obligatorios para crear e insertar un nuevo elemento `<li>` al final de una lista `<ul>`.**
8. **¿Qué combinación de propiedades utilizarías para obtener el nombre en MAYÚSCULAS de la etiqueta padre de un elemento guardado en la variable `precio`?**
9. **En un formulario con botones de opción (`<input type="radio" name="nivel">`), ¿qué método es el más adecuado para obtener todos los controles del grupo y qué propiedad lee el dato que envía cada opción?**
10. **En una vista MVC que renderiza una lista dinámica en el HTML, ¿para qué sirve ejecutar `lista.innerHTML = "";` antes de iniciar el ciclo que agrega los `<li>`?**

---

<details>
<summary><b>Ver respuestas para autoevaluación</b></summary>

1. Porque el cliente (usuario final) no abre ni ve la consola del navegador; el DOM permite leer y modificar los elementos visibles de la página web.
2. `getElementById` recibe el nombre del identificador **sin** el símbolo `#`, mientras que `querySelector` utiliza sintaxis de selector CSS y **sí requiere** el `#`.
3. Devuelve únicamente **el primer** nodo que encuentra con esa clase (un solo elemento), ignorando las demás tarjetas.
4. Ocurre un `TypeError: ...forEach is not a function` porque devuelve una `HTMLCollection`. Se soluciona recorriéndola con un ciclo `for...of` o utilizando `document.querySelectorAll(".tarjeta")`.
5. Devolverá `null`, porque el navegador lee el HTML de arriba hacia abajo y ejecuta el JavaScript antes de haber construido los nodos del `<body>`.
6. Con `innerHTML` el navegador interpreta la etiqueta y muestra **₡45 000** en negrita. Con `textContent` muestra literalmente el texto `<strong>₡45 000</strong>` con las etiquetas visibles.
7. 1) Crear el nodo en memoria (`document.createElement("li")`), 2) Llenar su contenido (`li.textContent = "..."`), y 3) Insertarlo en el DOM (`lista.append(li)`).
8. `precio.parentElement.tagName`
9. Se utiliza `document.getElementsByName("nivel")` y se lee la propiedad `.value` de cada control.
10. Sirve para limpiar o vaciar el contenido anterior del contenedor y evitar que los elementos nuevos se dupliquen debajo de los anteriores cada vez que se actualiza la vista.

</details>

---
*Greivin Montero Contreras · CSTI12004 · UA2 · Sesión 10 · 26/11/2026*
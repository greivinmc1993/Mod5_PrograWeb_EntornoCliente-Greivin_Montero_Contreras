# Cuestionario S12 · Eventos de formularios y carga

**Greivin Montero Contreras · CSTI12004 · UA2 · 30/11/2026**

**¿Qué aprendí?** Aprendí a controlar formularios y ejecutar código al cargar.

> Resuelve primero sin abrir el solucionario. Cada pregunta vale 1 punto. Tiempo sugerido: 10–15 minutos.

## Preguntas

### 1. ¿Qué evento detecta escribir, borrar o pegar texto en un campo?
- A) `input`
- B) `change`
- C) `load`

### 2. ¿Cuándo conviene usar `change`?
- A) Para cada movimiento del mouse.
- B) Cuando se confirma un cambio, por ejemplo al elegir una opción de un `select`.
- C) Solo cuando se carga la página.

### 3. ¿Por qué `Number(campo.value)` puede ser necesario?
- A) Porque `value` devuelve texto y necesitamos operar como número.
- B) Porque `value` siempre devuelve boolean.
- C) Porque `Number` borra el campo.

### 4. ¿Para qué sirve `trim()` en `campo.value.trim()`?
- A) Para convertir a mayúsculas.
- B) Para quitar espacios al inicio y al final.
- C) Para contar caracteres.

### 5. ¿Qué evento se escucha para procesar el envío de un formulario?
- A) `submit`
- B) `mousemove`
- C) `dblclick`

### 6. ¿Por qué se coloca `preventDefault()` al inicio del callback `submit`?
- A) Para evitar la recarga/envío tradicional y procesar los datos con JavaScript.
- B) Para impedir que se lean los campos.
- C) Para borrar la validación HTML.

### 7. ¿Qué devuelve `tipoSesion.value`?
- A) El texto visible de todas las opciones.
- B) El atributo `value` de la opción seleccionada.
- C) El número de opciones.

### 8. ¿Qué hace `formulario.reset()`?
- A) Reinicia los campos a sus valores iniciales.
- B) Envía el formulario.
- C) Recarga todas las imágenes.

### 9. ¿Qué ocurre en `DOMContentLoaded`?
- A) Se descargan todas las imágenes.
- B) El HTML ya fue leído y los nodos del DOM están disponibles.
- C) El formulario se envía.

### 10. Si un script consulta un elemento y obtiene `null`, ¿qué debes revisar primero?
- A) El color CSS.
- B) El selector y si el script se ejecuta antes de que exista el elemento.
- C) La velocidad del mouse.

<details>
<summary>▼ Ver solucionario y explicaciones</summary>

**1. **Respuesta: A.** `input` ocurre con cada cambio del valor, incluso al pegar o borrar; sirve para contadores en vivo.**

**2. **Respuesta: B.** `change` se utiliza comúnmente con `select`, `radio` y `checkbox`, o cuando el valor se confirma.**

**3. **Respuesta: A.** Aunque el input sea numérico, su propiedad `value` es una cadena. `Number` convierte ese texto a número.**

**4. **Respuesta: B.** `trim()` elimina espacios en los extremos del texto, por ejemplo antes de validar un nombre.**

**5. **Respuesta: A.** `submit` ocurre al enviar un formulario válido, ya sea pulsando el botón o usando el teclado.**

**6. **Respuesta: A.** Cancela el comportamiento predeterminado del formulario. No reemplaza validaciones HTML como `required`.**

**7. **Respuesta: B.** `value` entrega el valor de la opción seleccionada. `selectedOptions[0].textContent` puede obtener el texto visible.**

**8. **Respuesta: A.** `reset()` devuelve los controles a sus valores iniciales; suele usarse después de procesar el envío correctamente.**

**9. **Respuesta: B.** `DOMContentLoaded` se dispara cuando el documento HTML ya fue parseado. `load` espera además a recursos como imágenes.**

**10. **Respuesta: B.** Un selector puede devolver `null` si el ID/clase no coincide o si JavaScript corre antes de que el navegador haya creado ese nodo.**

</details>

## Cinco tips imprescindibles

1. `input` = cada cambio de texto; `change` = cambio confirmado; `keydown`/`keyup` = teclas.
2. `value` es texto. Convierte con `Number()` antes de hacer operaciones numéricas.
3. `trim()` quita espacios en los extremos; `selectedOptions[0].textContent` lee el texto visible del select.
4. En `submit`, usa `preventDefault()` para evitar la recarga y procesar con JavaScript.
5. `DOMContentLoaded` indica que el HTML está leído; `load` espera también recursos como imágenes y estilos.

---

### Resultado

- 9–10: muy buen dominio.
- 7–8: buen avance; repasa los errores.
- 5–6: vuelve a estudiar los conceptos clave.
- 0–4: repasa la ficha y vuelve a intentarlo.

> **Nota:** Los PDF de conceptos de S11 y S12 comparten el mismo temario de eventos. Para facilitar el estudio, organicé S11 alrededor de eventos de mouse/teclado y S12 alrededor de formularios/carga; ambos temas aparecen en el material fuente.

# Cuestionario S11 · Eventos de mouse y teclado

**Greivin Montero Contreras · CSTI12004 · UA2 · 27/11/2026**

**¿Qué aprendí?** Aprendí a responder a clics, teclas y movimientos con eventos.

> Resuelve primero sin abrir el solucionario. Cada pregunta vale 1 punto. Tiempo sugerido: 10–15 minutos.

## Preguntas

### 1. ¿Qué es un evento en una página web?
- A) Un archivo CSS.
- B) Algo que ocurre, como un clic, una tecla o un cambio en un campo.
- C) Una variable constante.

### 2. ¿Cuál es la forma correcta de escuchar un clic?
- A) `boton.addEventListener("click", avisar);`
- B) `boton.addEventListener("onclick", avisar);`
- C) `boton.click = avisar();`

### 3. ¿Qué diferencia hay entre `onclick` y `addEventListener()`?
- A) `onclick` permite varias funciones y `addEventListener` solo una.
- B) `onclick` guarda una función y una nueva asignación la reemplaza; `addEventListener` permite agregar escuchadores.
- C) No hay ninguna diferencia.

### 4. ¿Qué significa que registrar un evento no es ejecutarlo?
- A) El callback corre inmediatamente.
- B) El navegador guarda la función y la llama cuando ocurra el evento.
- C) El evento queda desactivado.

### 5. ¿Para qué sirve `evento.preventDefault()`?
- A) Para cancelar la acción predeterminada del navegador.
- B) Para borrar el HTML.
- C) Para repetir el evento.

### 6. ¿Qué propiedad indica el nodo donde ocurrió el evento?
- A) `evento.type`
- B) `evento.target`
- C) `evento.key`

### 7. ¿Qué evento ocurre cuando el puntero entra en un elemento?
- A) `mouseout`
- B) `mousemove`
- C) `mouseover`

### 8. ¿Qué información entregan `clientX` y `clientY`?
- A) El precio y el nombre.
- B) La posición del puntero en la ventana.
- C) El texto del formulario.

### 9. ¿Cuál es la diferencia entre `keydown` y `keyup`?
- A) `keydown` al presionar; `keyup` al soltar.
- B) `keydown` al pegar; `keyup` al enviar.
- C) Son idénticos.

### 10. ¿Qué conviene usar para resaltar visualmente una tarjeta al pasar el mouse, sin cambiar contenido ni guardar datos?
- A) CSS `:hover`.
- B) JavaScript `submit`.
- C) `DOMContentLoaded`.

<details>
<summary>▼ Ver solucionario y explicaciones</summary>

**1. **Respuesta: B.** Un evento representa una acción o suceso. JavaScript puede registrar un callback para responder cuando ocurre.**

**2. **Respuesta: A.** El tipo de evento se escribe sin el prefijo `on`. Se pasa la función sin paréntesis para que se ejecute después.**

**3. **Respuesta: B.** `onclick` es una propiedad. `addEventListener` registra funciones sin borrar las anteriores.**

**4. **Respuesta: B.** `addEventListener` deja preparado el callback; el clic real sucede más tarde, por interacción de la persona.**

**5. **Respuesta: A.** Puede impedir que un enlace navegue o que un formulario se envíe de la forma tradicional.**

**6. **Respuesta: B.** `target` apunta al nodo donde ocurrió el evento. `type` indica el nombre del evento.**

**7. **Respuesta: C.** `mouseover` se dispara al entrar; `mouseout` al salir y `mousemove` durante el movimiento.**

**8. **Respuesta: B.** Son coordenadas en píxeles de la posición del mouse dentro de la ventana del navegador.**

**9. **Respuesta: A.** `keydown` ocurre al bajar la tecla. `keyup` ocurre al soltarla, cuando el valor del campo suele estar actualizado.**

**10. **Respuesta: A.** CSS se encarga de la apariencia y los estados visuales. JavaScript se usa para acciones, datos y cambios de contenido.**

</details>

## Cinco tips imprescindibles

1. `addEventListener("click", ...)` espera la acción; registrar el evento no ejecuta el callback.
2. El nombre del evento va sin `on`: `"click"`, no `"onclick"`.
3. Pasa una función sin paréntesis si quieres que se ejecute después.
4. `preventDefault()` cancela la acción normal; no borra ni detiene todo JavaScript.
5. CSS controla apariencia; JavaScript responde a eventos y modifica contenido o datos.

---

### Resultado

- 9–10: muy buen dominio.
- 7–8: buen avance; repasa los errores.
- 5–6: vuelve a estudiar los conceptos clave.
- 0–4: repasa la ficha y vuelve a intentarlo.

> **Nota:** Los PDF de conceptos de S11 y S12 comparten el mismo temario de eventos. Para facilitar el estudio, organicé S11 alrededor de eventos de mouse/teclado y S12 alrededor de formularios/carga; ambos temas aparecen en el material fuente.

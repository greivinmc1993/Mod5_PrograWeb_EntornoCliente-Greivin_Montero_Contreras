# Cuestionario S11 · Eventos de mouse y teclado — RESUELTO

**Greivin Montero Contreras · CSTI12004 · UA2 · 27/11/2026**

**¿Qué aprendí?** Aprendí a responder a clics, teclas y movimientos con eventos.

> Cuestionario resuelto. Cada pregunta vale 1 punto.

## Preguntas y respuestas

### 1. ¿Qué es un evento en una página web?
- A) Un archivo CSS.
- B) Algo que ocurre, como un clic, una tecla o un cambio en un campo.
- C) Una variable constante.

**Respuesta correcta: B.** Un evento representa una acción o suceso que el navegador detecta. JavaScript puede escuchar ese suceso y ejecutar una función (callback) cuando ocurre.

### 2. ¿Cuál es la forma correcta de escuchar un clic?
- A) `boton.addEventListener("click", avisar);`
- B) `boton.addEventListener("onclick", avisar);`
- C) `boton.click = avisar();`

**Respuesta correcta: A.** El nombre del evento se escribe sin el prefijo `on`. Se pasa la función sin paréntesis para que se ejecute cuando ocurra el clic.

### 3. ¿Qué diferencia hay entre `onclick` y `addEventListener()`?
- A) `onclick` permite varias funciones y `addEventListener` solo una.
- B) `onclick` guarda una función y una nueva asignación la reemplaza; `addEventListener` permite agregar escuchadores.
- C) No hay ninguna diferencia.

**Respuesta correcta: B.** `onclick` es una propiedad: una nueva asignación sustituye la función anterior. `addEventListener()` permite registrar varios escuchadores para el mismo evento.

### 4. ¿Qué significa que registrar un evento no es ejecutarlo?
- A) El callback corre inmediatamente.
- B) El navegador guarda la función y la llama cuando ocurra el evento.
- C) El evento queda desactivado.

**Respuesta correcta: B.** Al registrar el evento, el navegador conserva el callback. La función se ejecuta después, cuando ocurre la interacción.

### 5. ¿Para qué sirve `evento.preventDefault()`?
- A) Para cancelar la acción predeterminada del navegador.
- B) Para borrar el HTML.
- C) Para repetir el evento.

**Respuesta correcta: A.** Por ejemplo, en un evento `submit` evita el envío tradicional del formulario y su recarga habitual. No borra el HTML ni detiene todo JavaScript.

### 6. ¿Qué propiedad indica el nodo donde ocurrió el evento?
- A) `evento.type`
- B) `evento.target`
- C) `evento.key`

**Respuesta correcta: B.** `target` identifica el elemento donde se originó el evento. `type` indica el nombre del evento y `key` informa la tecla pulsada.

### 7. ¿Qué evento ocurre cuando el puntero entra en un elemento?
- A) `mouseout`
- B) `mousemove`
- C) `mouseover`

**Respuesta correcta: C.** `mouseover` ocurre al entrar; `mouseout`, al salir; y `mousemove`, mientras el puntero se mueve.

### 8. ¿Qué información entregan `clientX` y `clientY`?
- A) El precio y el nombre.
- B) La posición del puntero en la ventana.
- C) El texto del formulario.

**Respuesta correcta: B.** Son las coordenadas en píxeles del puntero, relativas al área visible de la ventana del navegador.

### 9. ¿Cuál es la diferencia entre `keydown` y `keyup`?
- A) `keydown` al presionar; `keyup` al soltar.
- B) `keydown` al pegar; `keyup` al enviar.
- C) Son idénticos.

**Respuesta correcta: A.** `keydown` ocurre al presionar una tecla y `keyup` al liberarla. Si se mantiene presionada, `keydown` puede repetirse.

### 10. ¿Qué conviene usar para resaltar visualmente una tarjeta al pasar el mouse, sin cambiar contenido ni guardar datos?
- A) CSS `:hover`.
- B) JavaScript `submit`.
- C) `DOMContentLoaded`.

**Respuesta correcta: A.** CSS `:hover` es apropiado para cambios puramente visuales. JavaScript se utiliza cuando se necesita lógica, datos o modificar contenido.

## Solucionario rápido

| Pregunta | Respuesta |
|---|---|
| 1 | B |
| 2 | A |
| 3 | B |
| 4 | B |
| 5 | A |
| 6 | B |
| 7 | C |
| 8 | B |
| 9 | A |
| 10 | A |

## Cinco tips imprescindibles

1. `addEventListener("click", ...)` registra una función para que responda al clic; no la ejecuta al registrarla.
2. El nombre del evento va sin `on`: `"click"`, no `"onclick"`.
3. Pasa la función sin paréntesis: `avisar`, no `avisar()`, si quieres que se ejecute después.
4. `preventDefault()` cancela la acción predeterminada del navegador; no borra elementos ni detiene todo JavaScript.
5. CSS controla la apariencia; JavaScript responde a eventos y puede modificar contenido o datos.

## Resultado

- **9–10 puntos:** muy buen dominio.
- **7–8 puntos:** buen avance; repasa los errores.
- **5–6 puntos:** vuelve a estudiar los conceptos clave.
- **0–4 puntos:** repasa la ficha y vuelve a intentarlo.

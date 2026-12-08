# Cuestionario de Repaso · Sesión 14

**Módulo:** CSTI12004 Programación web en el entorno cliente

**Unidad:** UA2 Manipulación del DOM e interactividad web

**Tema:** Estados de controles: `radio`, `checkbox` y `select`

**Estudiante:** Greivin Montero Contreras

**Fecha:** 03/12/2026

### 1. ¿Cómo vinculas el estado de una casilla `<input type="checkbox" id="acepto">` con un botón `<button type="submit">` para que el botón solo esté activo cuando la casilla esté marcada?

Asignando el valor negado de `checked` a la propiedad `disabled` del botón tanto al cargar la página como dentro del evento `change` de la casilla:

```
botonEnviar.disabled = !casillaAcepto.checked;

```

Cuando `checked` es `false`, `!false` evalúa a `true` y el botón queda deshabilitado.

### 2. ¿Qué ocurre si ejecutas `document.querySelector('input[name="lugar"]:checked').value` cuando ningún botón de opción (`radio`) del grupo ha sido marcado todavía?

Lanza un error `Uncaught TypeError: Cannot read properties of null (reading 'value')`. Esto sucede porque `querySelector(':checked')` devuelve `null` cuando no encuentra ningún elemento marcado, y `null` no tiene propiedad `.value`. Para evitarlo, se recorre el grupo con `for...of` comprobando `if (r.checked)` o se verifica que el resultado no sea `null`.

### 3. Tienes dos botones `radio` con `name="t"`: `id="a"` (marcado inicialmente en HTML) e `id="b"`. Si en JavaScript ejecutas `b.checked = true;`, ¿qué valor tendrá `a.checked` inmediatamente después?

Tendrá el valor `false`. Al compartir el mismo atributo `name`, forman un grupo mutuamente excluyente: marcar uno desmarca automáticamente cualquier otro radio del mismo grupo.

### 4. Si cambias el estado de un control desde JavaScript (por ejemplo, `casilla.checked = true;` o `select.value = "producto";`), ¿se dispara automáticamente su evento `change`?

**No.** Modificar propiedades de estado mediante código JavaScript nunca dispara el evento `change`; este evento solo se ejecuta cuando el usuario realiza la acción en la interfaz. Si necesitas que se actualice un cálculo o resumen tras cambiar el valor por código, debes llamar manualmente a la función correspondiente.

### 5. En un elemento `<select id="tipo">`, ¿cuál es la diferencia entre leer `sel.value` y leer `sel.selectedOptions[0].textContent`?

* `sel.value`: Devuelve el valor interno del atributo `value="..."` de la etiqueta `<option>` seleccionada (lo que se procesa o envía).

* `sel.selectedOptions[0].textContent`: Devuelve el texto visible que la persona lee dentro de la lista desplegable para esa opción elegida.

### 6. ¿Qué valores toman `sel.value` y `sel.selectedIndex` si en JavaScript asignas un valor inexistente como `sel.value = "z";` a un `<select>` que solo tiene opciones `"x"` e `"y"`?

`sel.value` queda como una cadena vacía `""` y `sel.selectedIndex` toma el valor `-1` (indicando que ninguna opción de la lista coincide con ese valor).

### 7. ¿Qué efectos tiene asignar `control.disabled = true` sobre un botón, una opción `<option>` o un `<input>`?

1. El elemento sigue siendo visible en la página (a diferencia de `display: none`).

2. El usuario no puede hacer clic en él, escribir ni seleccionarlo.

3. No dispara eventos (como `click` o `change`).

4. Si es un campo de formulario, su dato no se envía al procesar el formulario.

### 8. Si tienes `<button id="btn" disabled>Ok</button>` con un `addEventListener("click", ...)` y ejecutas `btn.click()` desde JavaScript, ¿se ejecuta el evento de clic?

**No.** Un control con `disabled = true` ignora la interacción y no dispara eventos de clic, ni siquiera cuando se invocan mediante `btn.click()`.

### 9. ¿Por qué el botón `Enviar` puede quedar habilitado por error después de que el usuario pulsa `<button type="reset">Limpiar</button>`, y cómo se soluciona?

Porque al restablecer el formulario (`reset`), el navegador desmarca la casilla `Acepto` automáticamente **sin disparar el evento `change`** en dicha casilla. Se soluciona escuchando el evento `reset` directamente en el elemento `<form>`:

```
formulario.addEventListener("reset", () => {
    botonEnviar.disabled = true;
});

```

### 10. ¿Qué pseudoclase CSS permite aplicar estilos automáticamente a un botón cuando JavaScript lo apaga con `boton.disabled = true`?

La pseudoclase **`:disabled`** (por ejemplo, `.boton:disabled { opacity: 0.45; cursor: not-allowed; }`). El navegador la activa o desactiva automáticamente según el estado booleano de la propiedad `disabled`.

### 11. En *Casa Tomillo*, cuando el usuario elige `"Cocina de la casa"`, se deshabilita el radio de `"Tengo formación previa"`. ¿Qué paso adicional es obligatorio si ese radio ya estaba marcado antes de cambiar el taller?

Además de poner `radioAvanzado.disabled = true`, es obligatorio desmarcarlo explícitamente con `radioAvanzado.checked = false;`, ya que deshabilitar un radio no lo desmarca por sí solo y podría quedar seleccionado un nivel no válido para ese taller.

### 12. Para un campo de texto `<input id="idea">` que habilita un botón `Agregar`, ¿por qué usamos `campo.value.trim() === ""` junto con el evento `"input"`?

* El evento **`"input"`** evalúa el campo en tiempo real cada vez que se escribe o borra un carácter (sin esperar a que el usuario salga del campo como ocurre con `change`).

* El método **`.trim()`** elimina los espacios en blanco al inicio y al final, evitando que el botón se habilite si la persona únicamente presionó la barra espaciadora.
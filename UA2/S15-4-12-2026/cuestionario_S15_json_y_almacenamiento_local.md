# Cuestionario de Repaso · Sesión 15

**Módulo:** CSTI12004 Programación web en el entorno cliente

**Unidad:** UA2 Manipulación del DOM e interactividad web

**Tema:** JSON y almacenamiento local (`localStorage`)

**Estudiante:** Greivin Montero Contreras

**Fecha:** 04/12/2026

### 1. ¿Cuál es la diferencia fundamental entre guardar datos en una variable de JavaScript frente a guardarlos en `localStorage`?

Las variables en JavaScript residen en la memoria temporal de la página y se destruyen por completo al recargar (`F5`) o cerrar la pestaña. En cambio, `localStorage` almacena pares **clave → texto** de forma persistente en el navegador por dominio, sobreviviendo a recargas y reinicios del navegador hasta que se borren explícitamente.

### 2. ¿Qué reglas de sintaxis hacen que un texto JSON sea más estricto que un objeto literal de JavaScript?

1. Todas las claves (propiedades) deben ir encerradas obligatoriamente entre **comillas dobles** (`"cliente"`).
2. Las cadenas de texto solo admiten **comillas dobles** (nunca comillas simples `'...'`).
3. **No** admite funciones, valores `undefined`, comentarios (`//`) ni comas sobrantes después del último elemento.

### 3. ¿Para qué sirven `JSON.stringify()` y `JSON.parse()`, y qué tipo de dato devuelve cada uno?

* `JSON.stringify(valor)`: Convierte un objeto o vector de JavaScript en una cadena de texto en formato JSON. Devuelve un **`string`**.
* `JSON.parse(texto)`: Lee una cadena de texto JSON válida y construye una copia nueva en memoria. Devuelve un **`object`** (o array).

### 4. ¿Qué ocurre si ejecutas `localStorage.setItem("reserva", { cliente: "Ana" });` sin usar `JSON.stringify` y luego lees la clave con `getItem("reserva")`?

Como `localStorage` solo almacena texto, convierte el objeto a cadena a la fuerza y guarda literalmente `"[object Object]"`. Al recuperarlo con `getItem`, obtendrás ese texto inútil y no podrás acceder a `.cliente`.

### 5. Tienes `localStorage.setItem("n", 7);`. Si ejecutas `console.log(localStorage.getItem("n") + 1);`, ¿qué se imprime y por qué?

Imprime `"71"`. Aunque guardaste el número `7`, `localStorage` lo almacenó como el texto `"7"`. Al usar `+ 1`, JavaScript realiza una concatenación de cadenas en lugar de una suma matemática. Para sumar correctamente debes convertirlo antes con `Number(localStorage.getItem("n")) + 1`.

### 6. ¿Qué devuelve `localStorage.getItem("claveInexistente")` cuando la clave nunca ha sido guardada?

Devuelve **`null`**. Por ello es indispensable verificar `if (dato !== null)` antes de intentar leer propiedades sobre el resultado parseado.

### 7. ¿Cuál es la diferencia entre `localStorage.removeItem("clave")` y `localStorage.clear()`?

* `removeItem("clave")`: Elimina únicamente esa clave específica y su valor, dejando intactas todas las demás claves guardadas en el sitio.
* `clear()`: Elimina **todas** las claves almacenadas por ese sitio web en `localStorage` de una sola vez.

### 8. Compara brevemente `cookies`, `localStorage` y `sessionStorage` en cuanto a duración y envío al servidor.

* **Cookies:** Capacidad pequeña (~4 KB), duran hasta su fecha de vencimiento y **se envían automáticamente al servidor** en cada petición HTTP.
* **localStorage:** Capacidad media (~5 MB), duran indefinidamente hasta que el usuario o el código las borre, y **no viajan al servidor**.
* **sessionStorage:** Capacidad media (~5 MB), duran únicamente mientras la pestaña del navegador esté abierta (se borran al cerrarla) y **no viajan al servidor**.

### 9. ¿Qué error lanza el navegador si intentas superar el límite de capacidad de `localStorage` (~5 MB), qué pasa con los datos previos y cómo debes manejarlo?

Lanza **`QuotaExceededError`**. El nuevo dato no se guarda, pero **los datos que ya estaban almacenados permanecen intactos**. Se debe envolver la escritura (`setItem`) en un bloque `try / catch` para atrapar el error sin detener la ejecución de la página y evitar guardar archivos pesados como imágenes.

### 10. ¿Por qué no se deben guardar contraseñas ni imágenes directamente dentro de `localStorage`?

* **Seguridad:** Cualquier usuario o script puede inspeccionar y modificar el contenido en `F12 → Application → Local Storage`, por lo que nunca deben guardarse datos sensibles.
* **Capacidad:** Una sola imagen pesa entre 2 y 5 MB, agotando casi todo el límite de almacenamiento. Las imágenes se guardan como archivos externos y en JSON solo se guarda su ruta (ej. `"foto": "img/rosas.jpg"`).

### 11. En la integración con arquitectura MVC de *Luz Clara*, ¿qué capa se encarga de ejecutar `localStorage.setItem` y `JSON.parse`, y qué precaución toma antes de recargar el vector del modelo?

Se encarga el **Controlador** (`controlador.js`) mediante sus métodos `guardar()` y `cargar()`. Antes de recorrer los datos parseados y pasarlos por `this.reservar()`, el controlador vacía el vector del modelo (`this.modelo.lista = [];`) para evitar que los registros se dupliquen al recargar la página.

### 12. ¿Qué herramientas puedes usar para detectar un error de sintaxis en un texto JSON antes de ejecutarlo en tu aplicación?

1. Un validador en línea como **jsonlint.com**, que señala la línea exacta y el motivo del error.
2. **Visual Studio Code**, que al abrir un archivo `.json` subraya los errores en rojo y los detalla en el panel **Problemas** (`Ctrl+Shift+M`).
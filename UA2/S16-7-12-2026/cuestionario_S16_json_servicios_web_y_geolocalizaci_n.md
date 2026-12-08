# Cuestionario de Repaso · Sesión 16

**Módulo:** CSTI12004 Programación web en el entorno cliente

**Unidad:** UA2 Manipulación del DOM e interactividad web

**Tema:** JSON, servicios web (`fetch`), métodos de vectores y geolocalización

**Estudiante:** Greivin Montero Contreras

**Fecha:** 07/12/2026

### 1. ¿Cuál es la diferencia fundamental entre `find()` y `filter()` al consultar un vector de objetos?

* `find()` recorre el vector y devuelve **únicamente el primer elemento** que cumple la condición (o `undefined` si ninguno cumple).

* `filter()` recorre todo el vector y devuelve **un vector nuevo con todos los elementos** que cumplen la condición (o un vector vacío `[]` si ninguno cumple).

### 2. Dado el vector `const v = [5, 12, 8, 3];`, ¿qué devuelven `v.find((x) => x > 20)` y `v.filter((x) => x > 20)`?

* `v.find((x) => x > 20)` devuelve **`undefined`** (porque ningún elemento es mayor que 20).

* `v.filter((x) => x > 20)` devuelve **`[]`** (un vector vacío).

### 3. ¿Para qué se utiliza el método `map()` y qué relación tiene su resultado con el tamaño del vector original?

`map()` sirve para transformar cada elemento de un vector aplicando una función callback (por ejemplo, extraer solo los nombres o multiplicar precios). Siempre devuelve **un vector nuevo exactamente de la misma longitud** que el vector original.

### 4. ¿Por qué es obligatorio pasar el `0` como segundo argumento en `servicios.reduce((suma, s) => suma + s.precio, 0)` cuando sumas propiedades de objetos?

Porque si se omite el valor inicial `0`, `reduce()` toma el **primer objeto completo** del vector como valor inicial de `suma`, intentando sumar un objeto con un número (`[object Object]30000` o `NaN`). Con el `0` inicial, `suma` arranca como número.

### 5. ¿Por qué se recomienda escribir `v.slice().sort((a, b) => a - b)` en lugar de `v.sort((a, b) => a - b)` directamente?

Porque `.sort()` ordena y modifica el vector original directamente en memoria (mutación). Al anteponer `.slice()`, se crea primero una copia superficial del vector para ordenarla sin alterar el orden original de `v`.

### 6. En la expresión `servicios.filter((s) => s.disponible).map((s) => s.nombre)`, ¿qué ocurre paso a paso?

Primero, `filter()` crea un vector nuevo que contiene únicamente los objetos de servicio cuya propiedad `disponible` sea `true`. Luego, sobre ese vector filtrado, `map()` extrae solo la propiedad `nombre` de cada objeto, entregando un vector final de cadenas de texto.

### 7. En una petición `fetch("data/servicios.json")`, ¿qué función cumple el primer `.then((respuesta) => respuesta.json())`?

La respuesta inicial de `fetch` es un objeto de respuesta HTTP crudo. El método `.json()` lee el cuerpo de esa respuesta en texto JSON y lo convierte (parsea) en un objeto o vector real de JavaScript para que el segundo `.then((datos) => ...)` pueda manipularlo.

### 8. Si tienes `console.log("A"); fetch("data/x.json").then(() => console.log("B")); console.log("C");`, ¿en qué orden se imprimen las letras en la consola y por qué?

Se imprimen en el orden **`A`, `C`, `B`**. Esto sucede porque `fetch()` es **asíncrono**: lanza la solicitud en segundo plano y JavaScript continúa ejecutando las líneas siguientes (`C`) sin detener la página; el bloque `.then()` (`B`) se ejecuta después, cuando los datos terminan de llegar.

### 9. ¿Por qué `fetch("data/servicios.json")` falla con un error de CORS / `Failed to fetch` si abres tu página haciendo doble clic sobre `index.html`?

Porque al abrir el archivo con doble clic se utiliza el protocolo local `file://`, y por razones de seguridad los navegadores bloquean peticiones `fetch` entre archivos locales. Para que funcione debe abrirse mediante un servidor web local como **Live Server** (`http://127.0.0.1:5500/...`).

### 10. ¿Qué dos funciones callback recibe `navigator.geolocation.getCurrentPosition(exito, error)` y qué datos recibe cada una?

1. **`exito(posicion)`:** Se ejecuta si el usuario acepta compartir su ubicación; recibe un objeto `posicion` con las coordenadas en `posicion.coords.latitude` y `posicion.coords.longitude`.

2. **`error(problema)`:** Se ejecuta si el usuario rechaza el permiso o falla la detección; recibe un objeto `problema` con `problema.code` (`1` permiso denegado, `2` no disponible, `3` tiempo agotado) y `problema.message`.

### 11. ¿Cómo puedes verificar en JavaScript si el navegador del usuario soporta la API de geolocalización antes de llamarla?

Evaluando la expresión booleana `"geolocation" in navigator` (devuelve `true` si la propiedad existe en el objeto `navigator`).

### 12. En el Ejercicio 1 de *Casa Tomillo*, quieres mostrar el nombre de la panadería con cupo **más barata** a partir de `datos.talleres`. ¿Qué combinación de métodos lo resuelve en orden lógico?

1. Filtrar los que tienen cupo y pertenecen a Panadería: `.filter((t) => t.cupos > 0 && t.taller === "Panadería")`.

2. Ordenar de menor a mayor precio: `.sort((a, b) => a.precio - b.precio)`.

3. Tomar el primer resultado (el más económico): `[0]` o encadenar `.find(...)` tras ordenar los disponibles por precio.
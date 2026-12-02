# Cuestionario S10 · Repaso de objetos, clases y MVC

**Greivin Montero Contreras · CSTI12004 · UA1 · 26/11/2026**

**¿Qué aprendí?** Aprendí a integrar funciones, objetos, clases y MVC.

> Resuelve primero sin abrir el solucionario. Cada pregunta vale 1 punto. Tiempo sugerido: 10–15 minutos.

## Preguntas

### 1. ¿Qué diferencia principal hay entre un vector y un objeto literal?
- A) El vector usa posiciones numéricas; el objeto agrupa propiedades con nombres.
- B) El objeto solo guarda números.
- C) Son exactamente lo mismo.

### 2. ¿Qué método devuelve un vector nuevo con los precios transformados?
- A) `forEach()`
- B) `map()`
- C) `filter()`

### 3. ¿Qué devuelve normalmente `forEach()`?
- A) El vector original.
- B) Un vector nuevo.
- C) `undefined`.

### 4. En `sumar(a, b)`, ¿qué son `a` y `b`?
- A) Argumentos.
- B) Parámetros.
- C) Instancias.

### 5. ¿Qué hace `new Taller("Panadería", 8)`?
- A) Ejecuta un vector.
- B) Crea una instancia de la clase `Taller`.
- C) Declara un método.

### 6. ¿Qué representa `this` dentro de un método de instancia?
- A) El vector completo.
- B) El objeto actual.
- C) La página HTML.

### 7. Si `pan` tiene 8 cupos y `pan.inscribir(3)` los descuenta, ¿qué devuelve?
- A) 8.
- B) 5.
- C) 3.

### 8. Si después se llama `pan.inscribir(6)` cuando quedan 5 cupos y el método rechaza cantidades superiores, ¿qué ocurre?
- A) Inscribe 6 y queda -1.
- B) Devuelve `"Sin cupo"` y no descuenta.
- C) Reinicia a 8.

### 9. ¿Dónde debe ubicarse la regla `precio <= 0` en MVC?
- A) En el Modelo.
- B) En la Vista.
- C) En el archivo CSS.

### 10. ¿Cuál es el orden correcto para una reserva inválida?
- A) Vista muestra error → Modelo valida → Controlador crea reserva.
- B) Controlador recibe → crea `Reserva` → Modelo valida y devuelve `false` → Controlador pide a Vista mostrar error.
- C) CSS valida → Vista guarda → Modelo imprime.

<details>
<summary>▼ Ver solucionario y explicaciones</summary>

**1. **Respuesta: A.** Un vector es una lista ordenada con índices desde 0. Un objeto reúne datos en propiedades como nombre, precio o cupos.**

**2. **Respuesta: B.** `map()` aplica una transformación a cada elemento y devuelve un vector nuevo del mismo largo.**

**3. **Respuesta: C.** `forEach()` recorre y ejecuta una acción; no devuelve un vector con resultados.**

**4. **Respuesta: B.** Los parámetros se declaran en la función. Los argumentos son los valores enviados al llamarla, por ejemplo `sumar(2, 3)`.**

**5. **Respuesta: B.** `new` crea un objeto nuevo a partir del molde y ejecuta su constructor.**

**6. **Respuesta: B.** `this` permite leer o modificar las propiedades del objeto actual, como `this.cupos`.**

**7. **Respuesta: B.** El método resta 3 a los 8 cupos y devuelve el nuevo saldo: 5.**

**8. **Respuesta: B.** La condición `cantidad > this.cupos` se cumple y `return` termina el método antes de restar.**

**9. **Respuesta: A.** Las reglas del negocio y la validación que decide si una reserva se guarda pertenecen al Modelo.**

**10. **Respuesta: B.** El Controlador coordina: recibe la acción, crea la reserva, la envía al Modelo y, si este devuelve `false`, solicita a la Vista mostrar el error.**

</details>

## Cinco tips imprescindibles

1. Vector = lista ordenada; objeto = ficha con propiedades; clase = molde; instancia = objeto creado.
2. `forEach()` recorre, `map()` transforma y `filter()` selecciona. No intercambies sus propósitos.
3. `constructor` prepara la instancia; `new` crea el objeto; `this` accede a sus datos.
4. Una propiedad se consulta sin paréntesis; un método se ejecuta con paréntesis.
5. En MVC, el Modelo aplica reglas, la Vista muestra y el Controlador coordina.

---

### Resultado

- 9–10: muy buen dominio.
- 7–8: buen avance; repasa los errores.
- 5–6: vuelve a estudiar los conceptos clave.
- 0–4: repasa la ficha y vuelve a intentarlo.

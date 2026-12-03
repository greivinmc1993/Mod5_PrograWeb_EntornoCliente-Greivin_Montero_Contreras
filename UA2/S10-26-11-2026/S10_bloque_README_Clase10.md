<!--
CÓMO USAR ESTE BLOQUE (Clase 10)
1. Abra el README.md de la carpeta principal del repositorio
   (Mod5_PrograWeb_EntornoCliente-Nombre/README.md). Es el único README.
2. Busque la sección «📝 Respuestas de las prácticas».
3. Busque el aviso «📌 AQUÍ SE PEGAN LOS BLOQUES NUEVOS».
   Si no lo tiene, ubíquese debajo del último </details> de esa sección,
   antes de la línea --- que la cierra.
4. Pegue ARRIBA de ese aviso todo lo que sigue a este comentario:
   desde <details> hasta </details>. El aviso queda debajo, listo para la próxima clase.
5. Deje una línea en blanco antes y después del bloque.
6. Revise con Ctrl+Shift+V que las tablas se vean bien y guarde.
-->

<details>
<summary>▼<b>Clase 10 · 26/11/2026 · El DOM: árbol de nodos y selectores</b></summary>

**El árbol de UA2/S10/arbol/index.html** (complete con ├─ y └─)

## Clase 10 · 26/11/2026 · El DOM: árbol de nodos y selectores

### El árbol de UA2/S10/arbol/index.html

```text
BODY
├── H1
├── P
├── UL
│   ├── LI
│   ├── LI
│   └── LI
└── SCRIPT
```

### ¿Qué muestra? (UA2/S10/predice)

| # | Código | Mi predicción | Comprobado |
|---|---|---|---|
| 1 | `document.getElementById("titulo").textContent` | Menú del día | Sí |
| 2 | `document.getElementsByClassName("plato").length` | 2 | Sí |
| 3 | `document.querySelector(".plato").textContent` | Olla de carne | Sí |
| 4 | `document.querySelectorAll("li")[1].textContent` | Arroz con leche | Sí |
| 5 | `document.getElementById("precio").parentElement.tagName` | P | Sí |
| 6 | `p.textContent` después del innerHTML | Precio: ₡5 000 | Sí |
| 7 | `document.getElementById("precio")` después del innerHTML | null | Sí |

### Autoevaluación

| Indicador | Sí | Aún no |
|---|:---:|:---:|
| Explico qué es el DOM y dibujo un árbol de nodos. | X | |
| Busco un nodo por id y con querySelector. | X | |
| Busco varios por clase, etiqueta, name y con querySelectorAll. | X | |
| Distingo textContent de innerHTML. | X | |
| Creo un nodo y lo agrego con append. | X | |
| Cambio la vista de la miniaplicación sin tocar el modelo. | X | |

</details>




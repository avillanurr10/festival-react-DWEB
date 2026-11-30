# Evidencias RA2

## JavaScript

- `let`: permite cambiar el valor; ámbito de bloque. Ejemplo: total en minutosTotales.
- `const`: no permite reasignar la variable; ámbito de bloque. Un array const puede cambiar su contenido.
- `var`: permite reasignar y redeclarar; ámbito de función, no de bloque.
- Tipos: artista es string, inicio es number, solapan devuelve boolean, concierto es object y agenda es un array.
- `null` indica ausencia intencionada (no hay rechazo). `undefined` indica un valor no asignado o una función sin retorno explícito.

```js
function ejemplo() {
  if (true) {
    let a = 1
    const b = 2
    var c = 3
  }
  console.log(c) // a y b no son accesibles aquí
}
let pendiente // undefined
```

Operadores: `-`, `/`, `%` calculan; `+=` acumula; `===` y `!==` comparan; `<` compara horarios; `&&` y `||` combinan condiciones. El ternario elige singular o plural según el contador.

```js
// Bucle con incremento
for (let i = 0; i < 7; i++) {
  console.log(i)
}
/* for...of recorre los elementos
   de la agenda para sumar sus duraciones. */
```

Las cinco funciones reciben parámetros y devuelven texto, número, booleano o null según su finalidad. `buscar` escribe en consola y no tiene retorno útil.

## React

`onChange` actualiza los filtros; `onClick` añade y quita; `onSubmit` ejecuta buscar sin recargar gracias a preventDefault. `filter` combina filtros y elimina elementos sin mutar. Spread copia el array para añadir y ordenar. El contador se deriva de length.

## Pruebas manuales pendientes de comprobar

| Prueba | Resultado esperado |
|---|---|
| Añadir 1 y 2 | Rechazado |
| Añadir 1 y 3 | Permitido |
| Repetir 1 | Rechazado |
| Seleccionar 1,3,4,6,7 | 225 minutos |
| hora(1100) | 18:20 |
| BRUMA + indie | 1 resultado |
| BRUMA + rock | 0 resultados |

Comprobar también quitar un concierto, enviar el formulario y ejecutar `npm run build`. Añadir los resultados propios antes de entregar.

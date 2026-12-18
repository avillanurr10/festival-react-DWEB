# RA3 - Tarea 2: cartel, agenda y perfil

## Agenda

La agenda se mantiene en `App` y se pasa a `Agenda` por props. Los conciertos se muestran ordenados por hora de inicio. El contador y la duración total se calculan a partir de los conciertos seleccionados, no del cartel filtrado.

Bruma (18:00–18:45) y Horizonte (19:00–19:45) aparecen en la agenda: son dos conciertos y suman 90 minutos.

![Agenda con dos conciertos](evidencias/ra3-tarea2/01-agenda.webp)

Al quitar Bruma quedan 45 minutos de Horizonte. Órbita Violeta (18:20–19:20) sigue sin poder añadirse porque su horario coincide con el de Horizonte.

![Botón deshabilitado por solapamiento](evidencias/ra3-tarea2/02-solapamiento.webp)

`motivoRechazo` también detecta duplicados. Para detectar solapamientos utiliza `a.inicio < b.fin && b.inicio < a.fin`, de forma que dos conciertos contiguos son compatibles. Filtrar el cartel no modifica el estado de la agenda.

## Perfil del asistente

El formulario controla el alias y el género con `useState`, `value` y `onChange`. El perfil confirmado se guarda en `App` cuando el alias es válido. En la primera captura se ha guardado un alias y el género Rock.

![Perfil guardado](evidencias/ra3-tarea2/03-perfil-valido.webp)

Al introducir un alias superior a 20 caracteres y cambiar el género, el formulario muestra el error. El borrador sigue visible y el perfil confirmado conserva los valores anteriores.

![Validación y conservación del perfil confirmado](evidencias/ra3-tarea2/04-perfil-invalido.webp)

La validación aplica `trim()` y comprueba la longitud. `evento.preventDefault()` evita el envío tradicional del formulario y permite guardar sin recargar la página ni vaciar la agenda.

## Teclado y accesibilidad

El botón Guardar perfil muestra el foco mediante un contorno visible. Se puede acceder a los controles con Tab y activar los botones disponibles con Enter o Espacio. Las etiquetas están asociadas a sus campos con `htmlFor` e `id`. Los mensajes de confirmación usan `role="status"` y los errores de validación `role="alert"`.

![Foco visible en Guardar perfil y agenda conservada](evidencias/ra3-tarea2/05-teclado.webp)

## Depuración

En Sources se ha pausado la ejecución en `agregar`, dentro de `App.jsx`, antes de evaluar `motivoRechazo`. En Scope se ve el concierto recibido, Eclipse (id 7). La variable `rechazo` aún no está disponible porque la línea no ha terminado de ejecutarse.

![Breakpoint en App.jsx](evidencias/ra3-tarea2/06-sources.webp)

En React DevTools se ve el árbol de componentes (`App`, `Cabecera`, `ConciertoList`, `ConciertoCard`, `Agenda` y `AsistenteForm`) y los cinco estados iniciales de `App`: los dos filtros vacíos, la agenda vacía, el perfil `null` y el mensaje vacío.

![Árbol de componentes y estados de App](evidencias/ra3-tarea2/07-react-devtools.webp)

React calcula la interfaz a partir de las props y del estado. Cuando cambia la agenda o el perfil, vuelve a evaluar el JSX y actualiza el DOM. El navegador proporciona el DOM real y sus métodos, como `document`, `ref.current`, `textContent` e `innerHTML`, para inspeccionar sus elementos. jQuery permite seleccionar y modificar nodos directamente, pero aquí no se necesita: modificar a mano el DOM gestionado por React podría desincronizarlo del estado.

## Pruebas automáticas

`npm test` ejecuta 19 pruebas de las funciones de agenda y validación de alias. Las pruebas incluyen el conflicto tras quitar Bruma, los conciertos contiguos y los límites del alias:

| Alias | Resultado esperado |
| --- | --- |
| Vacío | Inválido |
| Solo espacios | Inválido |
| 2 caracteres | Inválido |
| 3 caracteres | Válido |
| 20 caracteres | Válido |
| 21 caracteres | Inválido |
| 3 caracteres con espacios en los extremos | Válido |

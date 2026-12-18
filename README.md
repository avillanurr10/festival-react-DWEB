# Festival React

Primera tarea de Desarrollo Web · RA1. El cartel muestra un concierto ficticio. El botón **Probar clic** muestra una confirmación en la tarjeta y en la consola.

## Arranque y construcción

Usa Node.js 20.19+ o 22.12+ dentro de sus respectivas ramas, o Node.js 24.

```powershell
npm install
npm run dev
npm run build
```

Abre la URL que indica Vite para comprobar la tarjeta. La construcción genera `dist/`. Para comprobar esa versión, ejecuta `npm run preview`.

## Recorrido

`index.html` contiene el elemento `#root` y carga `src/main.jsx` como módulo. `main.jsx` importa `App` y monta React en esa raíz. `App` importa el CSS, muestra `Cabecera` y pasa el objeto del concierto a `ConciertoCard`. La tarjeta lee la prop y vincula el botón con su manejador.

Consulta [EVIDENCIAS-RA1.md](EVIDENCIAS-RA1.md) para las comprobaciones y la explicación del código cliente.

## RA2

El cartel permite filtrar por artista y género, ordenar por inicio y añadir o quitar conciertos de una agenda. `agenda.js` contiene las cinco funciones de horarios y validación. Los datos son ficticios.

Consulta [EVIDENCIAS-RA2.md](EVIDENCIAS-RA2.md) para los conceptos y las pruebas manuales.

## RA3 — Tarea 2: cartel, agenda y perfil

- `App` mantiene filtros, agenda y perfil confirmado. Filtrar solo cambia el cartel, no la selección.
- `ConciertoList` calcula el motivo de rechazo con `motivoRechazo` y lo pasa a `ConciertoCard`. El botón Añadir se deshabilita con un motivo visible cuando existe duplicado o solapamiento. Si el fin coincide con el inicio de otro concierto, son compatibles.
- `Agenda` recibe los conciertos seleccionados y muestra horarios, contador y duración total. Al quitar uno se recalculan los motivos de rechazo.
- `AsistenteForm` controla el alias y el género preferido como borrador; `App` guarda el perfil confirmado. El envío utiliza `preventDefault()` y solo confirma aliases de 3 a 20 caracteres tras `trim()`. Un envío inválido no altera el perfil confirmado ni la agenda. No se usa almacenamiento persistente: los datos se mantienen durante la sesión de la página.
- Los campos tienen etiquetas asociadas; los mensajes usan `role="status"` o `role="alert"`, y los controles nativos permiten la navegación por teclado.

Pruebas automatizadas de las funciones:

```powershell
npm test
```

Consulta [EVIDENCIAS-RA3.md](EVIDENCIAS-RA3.md) para repasar Tarea 1 y [EVIDENCIAS-RA3-TAREA2.md](EVIDENCIAS-RA3-TAREA2.md) para las pruebas manuales y la depuración de esta entrega.

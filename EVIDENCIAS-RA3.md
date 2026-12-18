# Evidencias RA3 · Festival React

## 1. Punto de partida y componentes

Se reutilizan los datos de `src/data/conciertos.js` y las funciones de `src/utils/agenda.js`: `hora`, `duracion`, `solapan`, `motivoRechazo`, `minutosTotales` y `filtrarConciertos`.

`App` conserva los filtros y la agenda. `ConciertoList` recibe el array filtrado mediante props y crea una tarjeta por concierto. `ConciertoCard` recibe un concierto y la función `alAgregar`.

## 2. Lectura del documento y del DOM generado

El navegador analiza `index.html` y crea el documento, accesible mediante el objeto global `document`. Dentro de él está el elemento `#root`. En `src/main.jsx`, `createRoot(document.getElementById('root'))` indica a React dónde montar la aplicación.

Árbol DOM simplificado que genera esta aplicación:

```text
document
└── html
    ├── head
    └── body
        └── div#root
            ├── Cabecera
            └── main.cartel
                ├── h2 (Cartel)
                ├── form
                ├── p (número de conciertos)
                ├── section.lista-conciertos
                │   ├── article.concierto (Bruma)
                │   ├── article.concierto (Órbita Violeta)
                │   └── ... hasta ocho tarjetas
                └── sección Mi agenda
```

El árbol real también incluye los elementos internos de cada componente, como encabezados, listas de definición, botones y párrafos. Se puede comprobar en DevTools > Elements.

## 3. Asociación de un elemento con useRef

En `ConciertoCard.jsx` se crea `const tarjetaRef = useRef(null)` y se asocia a la tarjeta con `ref={tarjetaRef}`. Una vez montado el componente, `tarjetaRef.current` contiene el elemento DOM `<article>` real. Antes del montaje su valor inicial es `null`.

El botón «Inspeccionar DOM» recibe el objeto `event`. `event.currentTarget` es el botón al que se ha asociado el manejador; `tarjetaRef.current` es el artículo completo. Al pulsarlo, ambos elementos se muestran en Console.

## 4. textContent e innerHTML

El manejador `inspeccionarDOM` lee ambas propiedades del artículo:

- `textContent` devuelve el texto contenido en la tarjeta, incluyendo el texto de sus descendientes, sin conservar etiquetas HTML.
- `innerHTML` devuelve el marcado HTML interno, es decir, las etiquetas y el contenido que hay dentro del artículo.

Por ejemplo, `textContent` contiene el nombre del artista y los textos de los botones; `innerHTML` contiene elementos como `<h3>`, `<dl>`, `<button>` y `<p>`. Son lecturas distintas del mismo contenido. En este ejercicio solo se leen; no se introduce HTML mediante `innerHTML`.

## 5. Introducción declarativa del marcado con JSX

La lectura del marcado consiste en consultar el DOM ya creado mediante propiedades como `textContent` e `innerHTML`.

En cambio, la introducción declarativa con JSX consiste en describir en el componente qué elementos deben aparecer. React transforma ese JSX y actualiza el DOM cuando cambian las props o el estado. Por ejemplo:

```jsx
{mostrarDetalles && (
  <dl>
    <div><dt>Género</dt><dd>{genero}</dd></div>
  </dl>
)}
```

Cuando `mostrarDetalles` vale `true`, React representa el `<dl>`. Cuando vale `false`, React lo retira del DOM. No se busca el nodo para crearlo o borrarlo manualmente.

## 6. Props, map y key estable

`ConciertoList` recibe `conciertos` como prop y usa `map` para crear las tarjetas. Cada tarjeta usa `key={concierto.id}`. El identificador es estable y permite a React reconocer cada elemento de la lista cuando cambia el array.

## 7. Estado, clases, estilos y atributos

En `ConciertoCard` hay dos estados que controlan la presentación:

- `mostrarDetalles` muestra u oculta el bloque `<dl>`.
- `destacada` cambia `className` entre `concierto` y `concierto concierto-destacado`, y cambia el color del borde mediante `style`.

También cambian atributos según el estado: `data-visible`, `aria-expanded` y `aria-pressed`. Se pueden inspeccionar en DevTools > Elements después de pulsar los botones.

## 8. Depuración

Las capturas de Sources y React DevTools de la [Tarea 2](EVIDENCIAS-RA3-TAREA2.md#depuración) muestran la ejecución del manejador de App y el estado de los componentes.


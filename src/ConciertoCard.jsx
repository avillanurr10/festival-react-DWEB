import { useRef, useState } from 'react'
import { hora, duracion } from './utils/agenda.js'

export default function ConciertoCard({ concierto, alAgregar, motivo }) {
  const { artista, genero, inicio, fin } = concierto
  const tarjetaRef = useRef(null)
  const [mensaje, setMensaje] = useState('')
  const [clics, setClics] = useState(0)
  const [mostrarDetalles, setMostrarDetalles] = useState(true)
  const [destacada, setDestacada] = useState(false)

  function contarClics(event) {
    setClics(actual => actual + 1)

    // event.currentTarget es el botón que tiene asociado este manejador.
    console.log('event.currentTarget:', event.currentTarget)
    console.log('ref.current:', tarjetaRef.current)
  }

  function inspeccionarDOM(event) {
    console.log('Botón pulsado (event.currentTarget):', event.currentTarget)
    console.log('Tarjeta (ref.current):', tarjetaRef.current)

    if (tarjetaRef.current) {
      console.log('textContent:', tarjetaRef.current.textContent)
      console.log('innerHTML:', tarjetaRef.current.innerHTML)
    }
  }

  function probarClic() {
    const confirmacion = `Clic de prueba: ${artista}`
    console.info(confirmacion)
    setMensaje(confirmacion)
  }

  return (
    <article
      ref={tarjetaRef}
      className={destacada ? 'concierto concierto-destacado' : 'concierto'}
      style={{ borderColor: destacada ? '#ffd166' : '#8e75b5' }}
      data-artista={artista}
      data-visible={mostrarDetalles}
    >
      <h3>{artista}</h3>

      {mostrarDetalles && (
        <dl>
          <div>
            <dt>Género</dt>
            <dd>{genero}</dd>
          </div>
          <div>
            <dt>Horario</dt>
            <dd>{hora(inicio)} - {hora(fin)} ({duracion(concierto)} min)</dd>
          </div>
        </dl>
      )}

      <button type="button" onClick={contarClics}>
        Conteo de clics
      </button>
      <p>Has pulsado el botón {clics} veces</p>

      <button type="button" onClick={probarClic}>
        Probar clic
      </button>

      <button type="button" onClick={inspeccionarDOM}>
        Inspeccionar DOM
      </button>

      <button type="button" onClick={() => setMostrarDetalles(!mostrarDetalles)}
        aria-expanded={mostrarDetalles}>
        {mostrarDetalles ? 'Ocultar detalles' : 'Mostrar detalles'}
      </button>

      <button type="button" onClick={() => setDestacada(!destacada)}
        aria-pressed={destacada}>
        {destacada ? 'Quitar destacado' : 'Destacar tarjeta'}
      </button>

      <button type="button" disabled={motivo != null} aria-describedby={motivo ? `motivo-${concierto.id}` : undefined}
        onClick={() => alAgregar(concierto)}>
        Añadir
      </button>

      {motivo && <p id={`motivo-${concierto.id}`} className="motivo">{motivo}</p>}
      <p className="mensaje" role="status">{mensaje}</p>
    </article>
  )
}


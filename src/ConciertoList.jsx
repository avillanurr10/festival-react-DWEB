import ConciertoCard from './ConciertoCard.jsx'
import { motivoRechazo } from './utils/agenda.js'

export default function ConciertoList({ conciertos, agenda, alAgregar }) {
  if (conciertos.length === 0) {
    return (
      <p className="resultado-vacio" role="status">
        No hay conciertos que coincidan con la búsqueda.
      </p>
    )
  }

  return (
    <section className="lista-conciertos" aria-label="Listado de conciertos">
      {conciertos.map(concierto => (
        <ConciertoCard
          key={concierto.id}
          concierto={concierto}
          alAgregar={alAgregar}
          motivo={motivoRechazo(agenda, concierto)}
        />
      ))}
    </section>
  )
}


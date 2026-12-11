import ConciertoCard from './ConciertoCard.jsx'

export default function ConciertoList({ conciertos, alAgregar }) {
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
        />
      ))}
    </section>
  )
}

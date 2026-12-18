import { hora, duracion, minutosTotales } from './utils/agenda.js'

export default function Agenda({ conciertos, alQuitar, mensaje }) {
  const ordenados = [...conciertos].sort((a, b) => a.inicio - b.inicio)
  const total = minutosTotales(conciertos)

  return (
    <section className="panel agenda" aria-labelledby="titulo-agenda">
      <h2 id="titulo-agenda">Mi agenda</h2>
      <p><strong>{conciertos.length}</strong> {conciertos.length === 1 ? 'concierto' : 'conciertos'} · <strong>{total} min</strong> de duración total</p>
      <p role="status">{mensaje}</p>
      {ordenados.length === 0 ? <p>Tu agenda está vacía.</p> : (
        <ul className="agenda-lista">
          {ordenados.map(c => (
            <li key={c.id}>
              <div><strong>{c.artista}</strong><br />{hora(c.inicio)} - {hora(c.fin)} ({duracion(c)} min)</div>
              <button type="button" aria-label={`Quitar ${c.artista} de la agenda`} onClick={() => alQuitar(c.id)}>Quitar</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

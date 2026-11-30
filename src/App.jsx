import { useState } from 'react'
import Cabecera from './Cabecera.jsx'
import ConciertoCard from './ConciertoCard.jsx'
import { conciertos } from './data/conciertos.js'
import { motivoRechazo, minutosTotales } from './utils/agenda.js'
import './App.css'

export default function App() {
  const [artista, setArtista] = useState('')
  const [genero, setGenero] = useState('')
  const [agenda, setAgenda] = useState([])
  const [mensaje, setMensaje] = useState('')

  const visibles = conciertos.filter(c =>
    c.artista.toLowerCase().includes(artista.toLowerCase().trim()) &&
    (genero === '' || c.genero.toLowerCase() === genero.toLowerCase().trim())
  )
  const ordenados = [...visibles].sort((a, b) => a.inicio - b.inicio)

  function agregar(concierto) {
    const rechazo = motivoRechazo(agenda, concierto)
    if (rechazo !== null) {
      setMensaje(rechazo)
      return
    }
    setAgenda([...agenda, concierto])
    setMensaje('Concierto añadido')
  }

  function quitar(id) {
    setAgenda(agenda.filter(c => c.id !== id))
    setMensaje('Concierto eliminado')
  }

  function buscar(evento) {
    evento.preventDefault()
    console.log('Resultados:', ordenados.length)
  }

  return (
    <>
      <Cabecera />
      <main className="cartel">
        <h2>Cartel</h2>
        <form onSubmit={buscar}>
          <input aria-label="Artista" placeholder="Artista" value={artista}
            onChange={e => setArtista(e.target.value)} />
          <input aria-label="Género" placeholder="Género" value={genero}
            onChange={e => setGenero(e.target.value)} />
          <button type="submit">Buscar</button>
        </form>
        <p>{ordenados.length} {ordenados.length === 1 ? 'concierto' : 'conciertos'}</p>
        <p role="status">{mensaje}</p>
        {ordenados.map(c => <ConciertoCard key={c.id} concierto={c} alAgregar={agregar} />)}
        <h2>Mi agenda</h2>
        <p>{minutosTotales(agenda)} minutos</p>
        {agenda.map(c => (
          <p key={c.id}>{c.artista} <button onClick={() => quitar(c.id)}>Quitar</button></p>
        ))}
      </main>
    </>
  )
}

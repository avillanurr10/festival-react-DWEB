import { useState } from 'react'
import Cabecera from './Cabecera.jsx'
import ConciertoList from './ConciertoList.jsx'
import { conciertos } from './data/conciertos.js'
import { filtrarConciertos, motivoRechazo, minutosTotales } from './utils/agenda.js'
import './App.css'

export default function App() {
  const [artista, setArtista] = useState('')
  const [genero, setGenero] = useState('')
  const [agenda, setAgenda] = useState([])
  const [mensaje, setMensaje] = useState('')

  const visibles = filtrarConciertos(conciertos, artista, genero)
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

  function limpiarFiltros() {
    setArtista('')
    setGenero('')
  }

  return (
    <>
      <Cabecera />
      <main className="cartel">
        <h2>Cartel</h2>

        <form onSubmit={buscar}>
          <input
            aria-label="Artista"
            placeholder="Artista"
            value={artista}
            onChange={e => setArtista(e.target.value)}
          />
          <input
            aria-label="Género"
            placeholder="Género exacto"
            value={genero}
            onChange={e => setGenero(e.target.value)}
          />
          <button type="submit">Buscar</button>
          <button type="button" onClick={limpiarFiltros}>Limpiar filtros</button>
        </form>

        <p>{ordenados.length} {ordenados.length === 1 ? 'concierto' : 'conciertos'}</p>
        <p role="status">{mensaje}</p>

        <ConciertoList conciertos={ordenados} alAgregar={agregar} />

        <h2>Mi agenda</h2>
        <p>{minutosTotales(agenda)} minutos</p>
        {agenda.length === 0 ? (
          <p>Tu agenda está vacía.</p>
        ) : (
          agenda.map(c => (
            <p key={c.id}>
              {c.artista} <button type="button" onClick={() => quitar(c.id)}>Quitar</button>
            </p>
          ))
        )}
      </main>
    </>
  )
}

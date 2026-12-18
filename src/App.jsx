import { useState } from 'react'
import Cabecera from './Cabecera.jsx'
import ConciertoList from './ConciertoList.jsx'
import Agenda from './Agenda.jsx'
import AsistenteForm from './AsistenteForm.jsx'
import { conciertos } from './data/conciertos.js'
import { filtrarConciertos, motivoRechazo } from './utils/agenda.js'
import './App.css'

export default function App() {
  const [artista, setArtista] = useState('')
  const [genero, setGenero] = useState('')
  const [agenda, setAgenda] = useState([])
  const [perfil, setPerfil] = useState(null)
  const [mensaje, setMensaje] = useState('')

  const ordenados = filtrarConciertos(conciertos, artista, genero)
    .sort((a, b) => a.inicio - b.inicio)
  const generos = [...new Set(conciertos.map(c => c.genero))].sort()

  function agregar(concierto) {
    const rechazo = motivoRechazo(agenda, concierto)
    if (rechazo !== null) {
      setMensaje(rechazo)
      return
    }
    setAgenda(actual => motivoRechazo(actual, concierto) === null ? [...actual, concierto] : actual)
    setMensaje(`Concierto añadido: ${concierto.artista}.`)
  }

  function quitar(id) {
    setAgenda(actual => actual.filter(c => c.id !== id))
    setMensaje('Concierto eliminado de la agenda.')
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
        <section aria-labelledby="titulo-cartel">
          <h2 id="titulo-cartel">Cartel</h2>
          <form onSubmit={buscar} className="filtros">
            <label htmlFor="filtro-artista">Artista</label>
            <input id="filtro-artista" placeholder="Artista" value={artista}
              onChange={e => setArtista(e.target.value)} />
            <label htmlFor="filtro-genero">Género</label>
            <input id="filtro-genero" placeholder="Género exacto" value={genero}
              onChange={e => setGenero(e.target.value)} />
            <button type="submit">Buscar</button>
            <button type="button" onClick={limpiarFiltros}>Limpiar filtros</button>
          </form>
          <p role="status">{ordenados.length} {ordenados.length === 1 ? 'concierto' : 'conciertos'}</p>
          <ConciertoList conciertos={ordenados} agenda={agenda} alAgregar={agregar} />
        </section>
        <Agenda conciertos={agenda} alQuitar={quitar} mensaje={mensaje} />
        <AsistenteForm perfil={perfil} alGuardar={setPerfil} generos={generos} />
      </main>
    </>
  )
}

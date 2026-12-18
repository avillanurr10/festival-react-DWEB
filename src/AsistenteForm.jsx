import { useState } from 'react'
import { validarAlias } from './utils/perfil.js'

export default function AsistenteForm({ perfil, alGuardar, generos }) {
  const [alias, setAlias] = useState(perfil?.alias ?? '')
  const [genero, setGenero] = useState(perfil?.genero ?? '')
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  function guardar(evento) {
    evento.preventDefault()
    if (!validarAlias(alias)) {
      setError('El alias debe tener entre 3 y 20 caracteres después de quitar los espacios de los extremos.')
      setMensaje('')
      return
    }
    alGuardar({ alias: alias.trim(), genero })
    setError('')
    setMensaje('Perfil guardado correctamente.')
  }

  function cambiarAlias(evento) {
    setAlias(evento.target.value)
    setError('')
    setMensaje('')
  }

  return (
    <section className="panel" aria-labelledby="titulo-perfil">
      <h2 id="titulo-perfil">Perfil del asistente</h2>
      <form className="perfil-form" onSubmit={guardar} noValidate>
        <label htmlFor="alias">Alias ficticio</label>
        <input id="alias" value={alias} onChange={cambiarAlias}
          aria-describedby={error ? 'ayuda-alias error-alias' : 'ayuda-alias'} aria-invalid={Boolean(error)} />
        <p id="ayuda-alias" className="ayuda">Entre 3 y 20 caracteres, sin contar los espacios de los extremos.</p>
        {error && <p id="error-alias" role="alert" className="error">{error}</p>}
        <label htmlFor="genero-preferido">Género preferido</label>
        <select id="genero-preferido" value={genero} onChange={e => { setGenero(e.target.value); setMensaje('') }}>
          <option value="">Sin preferencia</option>
          {generos.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
        <button type="submit">Guardar perfil</button>
        <p role="status">{mensaje}</p>
      </form>
      <div className="perfil-confirmado">
        <h3>Perfil confirmado</h3>
        {perfil ? <p>Alias: <strong>{perfil.alias}</strong><br />Género: {perfil.genero || 'Sin preferencia'}</p> : <p>Aún no hay un perfil guardado.</p>}
      </div>
    </section>
  )
}

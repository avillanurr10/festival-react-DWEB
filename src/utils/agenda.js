// Convierte minutos a HH:MM.
export function hora(minutos) {
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60
  return `${String(horas).padStart(2, '0')}:${String(resto).padStart(2, '0')}`
}

export function duracion(concierto) {
  return concierto.fin - concierto.inicio
}

export function solapan(a, b) {
  return a.inicio < b.fin && b.inicio < a.fin
}

/* Devuelve el motivo de rechazo o null si el concierto es compatible. */
export function motivoRechazo(agenda, concierto) {
  for (const elegido of agenda) {
    if (elegido.id === concierto.id) return 'Este concierto ya está en tu agenda.'
    if (solapan(elegido, concierto)) return `Coincide con el concierto de ${elegido.artista}.`
  }
  return null
}

export function minutosTotales(agenda) {
  let total = 0
  for (const concierto of agenda) {
    total += duracion(concierto)
  }
  return total
}

// Filtra por artista y género. Si un filtro está vacío, no limita ese campo.
export function filtrarConciertos(lista, artista = '', genero = '') {
  return lista.filter(concierto =>
    concierto.artista.toLowerCase().includes(artista.toLowerCase().trim()) &&
    (genero.trim() === '' || concierto.genero.toLowerCase() === genero.toLowerCase().trim())
  )
}

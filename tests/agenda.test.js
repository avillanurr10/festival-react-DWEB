import { test } from 'node:test'
import assert from 'node:assert/strict'
import { conciertos } from '../src/data/conciertos.js'
import { hora, duracion, solapan, motivoRechazo, minutosTotales, filtrarConciertos } from '../src/utils/agenda.js'
const porId = id => conciertos.find(c => c.id === id)
test('1 y 2 incompatibles', () => { assert.equal(solapan(porId(1), porId(2)), true); assert.notEqual(motivoRechazo([porId(1)], porId(2)), null) })
test('1 y 3 compatibles', () => { assert.equal(solapan(porId(1), porId(3)), false); assert.equal(motivoRechazo([porId(1)], porId(3)), null) })
test('repetir 1 se rechaza', () => assert.match(motivoRechazo([porId(1)], porId(1)), /ya está/))
test('agenda compatible suma 225 minutos', () => {
  let agenda = []
  const ids = [1, 3, 4, 6, 7]
  // Bucle for clásico con incremento.
  for (let i = 0; i < ids.length; i++) {
    const concierto = porId(ids[i])
    assert.equal(motivoRechazo(agenda, concierto), null)
    agenda = [...agenda, concierto]
  }
  assert.equal(minutosTotales(agenda), 225)
  assert.equal(duracion(porId(1)), 45)
})
test('hora 1100', () => assert.equal(hora(1100), '18:20'))
test('BRUMA indie', () => assert.equal(filtrarConciertos(conciertos, 'BRUMA', 'indie').length, 1))
test('BRUMA rock', () => assert.equal(filtrarConciertos(conciertos, 'BRUMA', 'rock').length, 0))
test('horarios contiguos compatibles', () => assert.equal(solapan({inicio: 0, fin: 10}, {inicio: 10, fin: 20}), false))

test('1 y 3 añadidos, 2 sigue solapándose tras quitar 1', () => {
  const [uno, dos, tres] = [1, 2, 3].map(porId)
  let agenda = [uno]
  assert.match(motivoRechazo(agenda, dos), /Bruma/)
  assert.equal(motivoRechazo(agenda, tres), null)
  agenda = [...agenda, tres]
  assert.equal(minutosTotales(agenda), 90)
  agenda = agenda.filter(c => c.id !== uno.id)
  assert.match(motivoRechazo(agenda, dos), /Horizonte/)
  assert.equal(minutosTotales(agenda), 45)
  assert.equal(motivoRechazo([], dos), null)
})

test('dos conciertos contiguos se pueden añadir', () => {
  const a = { id: 100, inicio: 120, fin: 150 }
  const b = { id: 101, inicio: 150, fin: 180 }
  assert.equal(motivoRechazo([a], b), null)
  assert.equal(motivoRechazo([b], a), null)
})

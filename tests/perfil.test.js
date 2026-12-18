import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validarAlias } from '../src/utils/perfil.js'

const casos = [
  ['', false], ['   ', false], ['ab', false], ['abc', true],
  ['a'.repeat(20), true], ['a'.repeat(21), false],
  ['  abc  ', true], ['  ab  ', false], ['  ' + 'a'.repeat(20) + '  ', true],
]
for (const [borrador, esperado] of casos) {
  test(`alias ${JSON.stringify(borrador)}: ${esperado ? 'válido' : 'inválido'}`, () => {
    assert.equal(validarAlias(borrador), esperado)
  })
}

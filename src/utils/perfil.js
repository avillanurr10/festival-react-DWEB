export function validarAlias(borrador) {
  const alias = borrador.trim()
  return alias.length >= 3 && alias.length <= 20
}

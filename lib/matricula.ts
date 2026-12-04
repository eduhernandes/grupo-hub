export function normalizarMatricula(value: string): string {
  const matricula = value.trim()
  return /^\d+$/.test(matricula)
    ? matricula.replace(/^0+(?=\d)/, '')
    : matricula.toLocaleLowerCase()
}

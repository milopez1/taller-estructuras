export function esValido(texto) {
  return typeof texto === 'string' && texto.length > 0 && texto.length < 50;
}

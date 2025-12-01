import { color1, color2, color3, color4 } from '../data/colors.js';

export function buscarHex(nombreColor) {
  const lista = [color1, color2, color3, color4];
  const encontrado = lista.find(c => c.nombre.toLowerCase() === String(nombreColor).toLowerCase());
  return encontrado ? encontrado.hex : null;
}

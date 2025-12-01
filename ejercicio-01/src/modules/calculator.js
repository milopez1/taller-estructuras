import { IVA } from './products.js';

export function calcularTotal(precio) {
  return +(precio * (1 + IVA));
}

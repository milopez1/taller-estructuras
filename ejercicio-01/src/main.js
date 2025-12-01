import { producto1, producto2, producto3 } from './modules/products.js';
import { calcularTotal } from './modules/calculator.js';

const lista = [producto1, producto2, producto3];

lista.forEach(p => {
  const total = calcularTotal(p.precio);
  console.log(`El producto ${p.nombre} cuesta $${total} con impuesto`);
});

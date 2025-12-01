// Ejercicio 09 - Buscador de Colores (no-module bundle)
const color1 = { nombre: 'rojo', hex: '#FF0000' };
const color2 = { nombre: 'azul', hex: '#0000FF' };
const color3 = { nombre: 'verde', hex: '#00FF00' };
const color4 = { nombre: 'amarillo', hex: '#FFFF00' };

function buscarHex(nombreColor) {
  const lista = [color1, color2, color3, color4];
  const encontrado = lista.find(c => c.nombre.toLowerCase() === String(nombreColor).toLowerCase());
  return encontrado ? encontrado.hex : null;
}

const nombre = 'azul';
const resultado = buscarHex(nombre);
// UI
const cont9 = document.createElement('div');
cont9.style.fontFamily = 'Arial, sans-serif';
cont9.style.padding = '16px';
const h9 = document.createElement('h2'); h9.textContent = 'Buscador de Colores'; cont9.appendChild(h9);
const p9 = document.createElement('p'); p9.textContent = resultado ? `Hex de ${nombre}: ${resultado}` : 'Color no encontrado'; cont9.appendChild(p9);
document.body.appendChild(cont9);

console.log(resultado ? `Hex de ${nombre}: ${resultado}` : 'Color no encontrado');

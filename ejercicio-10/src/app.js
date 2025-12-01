// Ejercicio 10 - Validador de Mensajes (no-module bundle)
function esValido(texto) {
  return typeof texto === 'string' && texto.length > 0 && texto.length < 50;
}

class Message {
  constructor(contenido) {
    this.contenido = esValido(contenido) ? contenido : 'Mensaje inválido';
  }
}

const textoLargo = 'Este es un texto muy largo que supera los cincuenta caracteres para probar.';
const m1 = new Message(textoLargo);
const m2 = new Message('Hola mundo');
// UI
const cont10 = document.createElement('div');
cont10.style.fontFamily = 'Arial, sans-serif';
cont10.style.padding = '16px';
const h10 = document.createElement('h2'); h10.textContent = 'Validador de Mensajes'; cont10.appendChild(h10);
const preL = document.createElement('pre'); preL.textContent = 'Mensaje largo: ' + JSON.stringify(m1, null, 2); cont10.appendChild(preL);
const preS = document.createElement('pre'); preS.textContent = 'Mensaje corto: ' + JSON.stringify(m2, null, 2); cont10.appendChild(preS);
document.body.appendChild(cont10);

console.log('Mensaje largo:', m1);
console.log('Mensaje corto:', m2);

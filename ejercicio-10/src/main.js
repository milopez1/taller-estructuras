import Message from './components/Message.js';

const textoLargo = 'Este es un texto muy largo que supera los cincuenta caracteres para probar.';
const m1 = new Message(textoLargo);
const m2 = new Message('Hola mundo');

console.log('Mensaje largo:', m1);
console.log('Mensaje corto:', m2);

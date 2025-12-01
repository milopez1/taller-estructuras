import { buscarHex } from './utils/search.js';

const nombre = 'azul';
const resultado = buscarHex(nombre);
console.log(resultado ? `Hex de ${nombre}: ${resultado}` : 'Color no encontrado');

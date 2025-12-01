import { esValido } from '../validators/textValidator.js';

export default class Message {
  constructor(contenido) {
    this.contenido = esValido(contenido) ? contenido : 'Mensaje inválido';
  }
}

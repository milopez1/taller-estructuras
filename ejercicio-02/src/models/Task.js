import { generarID } from '../utils/ids.js';

export default class Task {
  constructor(titulo) {
    this.titulo = titulo;
    this.id = generarID();
    this.completada = false;
  }

  marcarCompletada() {
    this.completada = true;
  }
}

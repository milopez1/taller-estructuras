import { ScoreLogic } from '../logic/ScoreLogic.js';

export default class Player {
  constructor(nombre, monedas, vidas) {
    this.nombre = nombre;
    this.monedas = monedas;
    this.vidas = vidas;
    this.puntajeFinal = ScoreLogic.calcularPuntos(monedas, vidas);
  }
}

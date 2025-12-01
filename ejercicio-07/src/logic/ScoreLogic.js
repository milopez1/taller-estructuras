export class ScoreLogic {
  static calcularPuntos(monedas, vidas) {
    return (monedas * 10) + (vidas * 50);
  }
}

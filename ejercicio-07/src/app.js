// Ejercicio 07 - Ranking de Jugadores (no-module bundle)
class ScoreLogic {
  static calcularPuntos(monedas, vidas) {
    return (monedas * 10) + (vidas * 50);
  }
}

class Player {
  constructor(nombre, monedas, vidas) {
    this.nombre = nombre;
    this.monedas = monedas;
    this.vidas = vidas;
    this.puntajeFinal = ScoreLogic.calcularPuntos(monedas, vidas);
  }
}

const p1 = new Player('Ana', 10, 3);
const p2 = new Player('Luis', 5, 6);

console.log('Jugador 1:', p1);
console.log('Jugador 2:', p2);

if (p1.puntajeFinal > p2.puntajeFinal) {
  console.log(`${p1.nombre} ganó con ${p1.puntajeFinal} puntos`);
} else if (p2.puntajeFinal > p1.puntajeFinal) {
  console.log(`${p2.nombre} ganó con ${p2.puntajeFinal} puntos`);
} else {
  console.log('Empate');
}

// UI
const cont7 = document.createElement('div');
cont7.style.fontFamily = 'Arial, sans-serif';
cont7.style.padding = '16px';
const h7 = document.createElement('h2'); h7.textContent = 'Ranking de Jugadores'; cont7.appendChild(h7);
const pre1 = document.createElement('pre'); pre1.textContent = 'Jugador 1: ' + JSON.stringify(p1, null, 2); cont7.appendChild(pre1);
const pre2 = document.createElement('pre'); pre2.textContent = 'Jugador 2: ' + JSON.stringify(p2, null, 2); cont7.appendChild(pre2);
const result = document.createElement('p');
if (p1.puntajeFinal > p2.puntajeFinal) {
  result.textContent = `${p1.nombre} ganó con ${p1.puntajeFinal} puntos`;
} else if (p2.puntajeFinal > p1.puntajeFinal) {
  result.textContent = `${p2.nombre} ganó con ${p2.puntajeFinal} puntos`;
} else {
  result.textContent = 'Empate';
}
cont7.appendChild(result);
document.body.appendChild(cont7);

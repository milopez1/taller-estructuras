import Player from './models/Player.js';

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

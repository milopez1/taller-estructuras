// Ejercicio 03 - Calculadora Geométrica (no-module bundle)
function areaCirculo(radio) {
  return Math.PI * radio * radio;
}

function areaCuadrado(lado) {
  return lado * lado;
}

function areaTriangulo(base, altura) {
  return (base * altura) / 2;
}

const a1 = areaCirculo(10);
const a2 = areaCuadrado(5);
const a3 = areaTriangulo(10, 20);

// UI
const cont3 = document.createElement('div');
cont3.style.fontFamily = 'Arial, sans-serif';
cont3.style.padding = '16px';
const h3 = document.createElement('h2');
h3.textContent = 'Calculadora Geométrica';
cont3.appendChild(h3);
const ul = document.createElement('ul');
const li1 = document.createElement('li'); li1.textContent = `Área círculo (r=10): ${a1.toFixed(2)}`; ul.appendChild(li1);
const li2 = document.createElement('li'); li2.textContent = `Área cuadrado (lado=5): ${a2.toFixed(2)}`; ul.appendChild(li2);
const li3 = document.createElement('li'); li3.textContent = `Área triángulo (b=10,h=20): ${a3.toFixed(2)}`; ul.appendChild(li3);
cont3.appendChild(ul);
document.body.appendChild(cont3);

console.log('Área círculo (r=10):', a1);
console.log('Área cuadrado (lado=5):', a2);
console.log('Área triángulo (b=10,h=20):', a3);

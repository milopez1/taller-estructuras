// Ejercicio 01 - Sistema de Inventario (no-module bundle)
const producto1 = { id: 1, nombre: 'Laptop', precio: 1000 };
const producto2 = { id: 2, nombre: 'Mouse', precio: 30 };
const producto3 = { id: 3, nombre: 'Teclado', precio: 75 };
const IVA = 0.19;

function calcularTotal(precio) {
  return +(precio * (1 + IVA));
}

const lista = [producto1, producto2, producto3];

function formatoDinero(n) {
  return n.toFixed(2);
}

// Mostrar en consola y en página
const container = document.createElement('div');
container.style.fontFamily = 'Arial, sans-serif';
container.style.padding = '16px';
const h = document.createElement('h2');
h.textContent = 'Sistema de Inventario';
container.appendChild(h);
const ul = document.createElement('ul');
lista.forEach(p => {
  const total = calcularTotal(p.precio);
  const text = `El producto ${p.nombre} cuesta $${formatoDinero(total)} con impuesto`;
  console.log(text);
  const li = document.createElement('li');
  li.textContent = text;
  ul.appendChild(li);
});
container.appendChild(ul);
document.body.appendChild(container);

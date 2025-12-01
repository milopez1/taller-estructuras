// Ejercicio 05 - Conversor de Unidades (no-module bundle)
const LIBRAS_POR_KILO = 2.2046;

function kilosALibras(kilos) {
  return +(kilos * LIBRAS_POR_KILO);
}

const kilos = 80;
const libras = kilosALibras(kilos);

// UI
const cont5 = document.createElement('div');
cont5.style.fontFamily = 'Arial, sans-serif';
cont5.style.padding = '16px';
const h5 = document.createElement('h2'); h5.textContent = 'Conversor de Unidades'; cont5.appendChild(h5);
const p = document.createElement('p'); p.textContent = `${kilos} kilos equivalen a ${libras.toFixed(2)} libras`; cont5.appendChild(p);
document.body.appendChild(cont5);

console.log(`${kilos} kilos equivalen a ${libras} libras`);

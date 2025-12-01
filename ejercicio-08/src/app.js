// Ejercicio 08 - Configuración Global (no-module bundle)
const CONFIG = {
  tema: 'claro'
};

function cambiarTema() {
  CONFIG.tema = CONFIG.tema === 'claro' ? 'oscuro' : 'claro';
}

console.log('Tema inicial:', CONFIG.tema);
cambiarTema();
console.log('Tema después de cambiar:', CONFIG.tema);

// UI
const cont8 = document.createElement('div');
cont8.style.fontFamily = 'Arial, sans-serif';
cont8.style.padding = '16px';
const h8 = document.createElement('h2'); h8.textContent = 'Configuración Global'; cont8.appendChild(h8);
const pInit = document.createElement('p'); pInit.textContent = 'Tema inicial: claro'; cont8.appendChild(pInit);
const pAfter = document.createElement('p'); pAfter.textContent = `Tema después de cambiar: ${CONFIG.tema}`; cont8.appendChild(pAfter);
document.body.appendChild(cont8);

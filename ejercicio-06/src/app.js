// Ejercicio 06 - Sistema de Logs (no-module bundle)
function info(msg) {
  console.log(`[INFO]: ${msg}`);
}

function error(msg) {
  console.error(`[ERROR]: ${msg}`);
}

const imprimirMensaje = info;
const imprimirFallo = error;

// UI
const cont6 = document.createElement('div');
cont6.style.fontFamily = 'Arial, sans-serif';
cont6.style.padding = '16px';
const h6 = document.createElement('h2'); h6.textContent = 'Sistema de Logs'; cont6.appendChild(h6);
const ul = document.createElement('ul');
function addLog(level, msg) {
  const li = document.createElement('li');
  li.textContent = `[${level}] ${msg}`;
  ul.appendChild(li);
}
cont6.appendChild(ul);
document.body.appendChild(cont6);

imprimirMensaje('El sistema inició correctamente');
addLog('INFO','El sistema inició correctamente');
imprimirFallo('Hubo un error de conexión');
addLog('ERROR','Hubo un error de conexión');

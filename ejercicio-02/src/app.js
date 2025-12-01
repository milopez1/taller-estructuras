// Ejercicio 02 - Gestor de Tareas (no-module bundle)
function generarID() {
  return Date.now();
}

class Task {
  constructor(titulo) {
    this.titulo = titulo;
    this.id = generarID();
    this.completada = false;
  }

  marcarCompletada() {
    this.completada = true;
  }
}

const tarea = new Task('Comprar leche');

// Crear UI
const cont2 = document.createElement('div');
cont2.style.fontFamily = 'Arial, sans-serif';
cont2.style.padding = '16px';
const h2 = document.createElement('h2');
h2.textContent = 'Gestor de Tareas';
cont2.appendChild(h2);
const pre = document.createElement('pre');
pre.textContent = 'Tarea creada: ' + JSON.stringify(tarea, null, 2);
cont2.appendChild(pre);

// Marcar completada y mostrar cambio
tarea.marcarCompletada();
const pre2 = document.createElement('pre');
pre2.textContent = 'Tarea tras marcar completada: ' + JSON.stringify(tarea, null, 2);
cont2.appendChild(pre2);

document.body.appendChild(cont2);
console.log('Tarea creada:', tarea);
console.log('Tarea tras marcar completada:', tarea);

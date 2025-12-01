import Task from './models/Task.js';

const tarea = new Task('Comprar leche');
console.log('Tarea creada:', tarea);
tarea.marcarCompletada();
console.log('Tarea tras marcar completada:', tarea);

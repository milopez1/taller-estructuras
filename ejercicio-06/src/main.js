import { info as imprimirMensaje, error as imprimirFallo } from './services/logger.js';

imprimirMensaje('El sistema inició correctamente');
imprimirFallo('Hubo un error de conexión');

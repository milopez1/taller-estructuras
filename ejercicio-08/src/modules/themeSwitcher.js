import { CONFIG } from '../config/settings.js';

export function cambiarTema() {
  CONFIG.tema = CONFIG.tema === 'claro' ? 'oscuro' : 'claro';
}

import { CONFIG } from './config/settings.js';
import { cambiarTema } from './modules/themeSwitcher.js';

console.log('Tema inicial:', CONFIG.tema);
cambiarTema();
console.log('Tema después de cambiar:', CONFIG.tema);

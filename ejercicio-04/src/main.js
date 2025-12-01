import User from './models/User.js';
import { ROLES } from './config/roles.js';

const admin = new User('María', ROLES.ADMIN);
const invitado = new User('Invitado');

console.log('Admin:', admin);
console.log('Invitado:', invitado);

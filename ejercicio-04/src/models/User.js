import { ROLES } from '../config/roles.js';

export default class User {
  constructor(nombre, rol = ROLES.GUEST) {
    this.nombre = nombre;
    this.rol = rol;
  }
}

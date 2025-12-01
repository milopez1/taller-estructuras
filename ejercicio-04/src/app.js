// Ejercicio 04 - Perfiles de Usuario (no-module bundle)
const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  GUEST: 'guest'
};

class User {
  constructor(nombre, rol = ROLES.GUEST) {
    this.nombre = nombre;
    this.rol = rol;
  }
}

const admin = new User('María', ROLES.ADMIN);
const invitado = new User('Invitado');

// UI
const cont4 = document.createElement('div');
cont4.style.fontFamily = 'Arial, sans-serif';
cont4.style.padding = '16px';
const h4 = document.createElement('h2'); h4.textContent = 'Perfiles de Usuario'; cont4.appendChild(h4);
const preA = document.createElement('pre'); preA.textContent = 'Admin: ' + JSON.stringify(admin, null, 2); cont4.appendChild(preA);
const preB = document.createElement('pre'); preB.textContent = 'Invitado: ' + JSON.stringify(invitado, null, 2); cont4.appendChild(preB);
document.body.appendChild(cont4);

console.log('Admin:', admin);
console.log('Invitado:', invitado);

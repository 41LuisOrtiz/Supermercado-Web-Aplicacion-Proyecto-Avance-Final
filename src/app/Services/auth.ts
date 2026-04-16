import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usuarios = [
    { usuario: 'admin', password: 'admin123', rol: 'administrador', nombre: 'Administrador' },
    { usuario: 'empleado1', password: 'emp123', rol: 'empleado', nombre: 'Empleado 1' },
    { usuario: 'empleado2', password: 'emp123', rol: 'empleado', nombre: 'Empleado 2' }
  ];

  login(usuario: string, password: string): boolean {
    const user = this.usuarios.find(u => u.usuario === usuario && u.password === password);
    if (user) {
      localStorage.setItem('usuario', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem('usuario');
  }

  getUsuario() {
    const data = localStorage.getItem('usuario');
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return this.getUsuario() !== null;
  }

  isAdmin(): boolean {
    const user = this.getUsuario();
    return user && user.rol === 'administrador';
  }
}
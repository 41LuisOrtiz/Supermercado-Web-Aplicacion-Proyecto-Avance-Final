import { Routes } from '@angular/router';
import { Categorias } from './Pages/categorias/categorias';
import { Productos } from './Pages/productos/productos';
import { Clientes } from './Pages/clientes/clientes';
import { Empleados } from './Pages/empleados/empleados';
import { Login } from './Pages/login/login';
import { Dashboard } from './Pages/dashboard/dashboard';



export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'categorias', component: Categorias },
    { path: 'productos', component: Productos },
    { path: 'clientes', component: Clientes },
    { path: 'empleados', component: Empleados },
    { path: 'dashboard', component: Dashboard },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login', pathMatch: 'full' }
];

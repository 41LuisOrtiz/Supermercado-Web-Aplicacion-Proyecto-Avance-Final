import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Categoria } from '../Models/categoria';
import { Producto } from '../Models/producto';
import { Cliente } from '../Models/cliente';
import { Empleado } from '../Models/Empleado';


@Injectable({
  providedIn: 'root',
})
export class ApiSupermercado {
  private url = 'http://supermercadowebapi.somee.com/api';

  constructor(private httpClient: HttpClient) { }

  //Metodos de Categorias
  getCategorias() {
    return this.httpClient.get<Categoria[]>(`${this.url}/categoria/getcategorias`);
  }
  addCategoria(categoria: Categoria) {
    return this.httpClient.post<Categoria>(`${this.url}/categoria/guardarCategoria`, categoria);
  }
  updateCategoria(categoria: Categoria) {
    return this.httpClient.put<Categoria>(`${this.url}/categoria/actualizarCategoria`, categoria);
  }

  //Metodos de Productos
  getProductos() {
    return this.httpClient.get<Producto[]>(`${this.url}/productos/ObtenerProductos`);
  }
  getProductoPorId(id: number) {
    return this.httpClient.get<Producto>(`${this.url}/productos/${id}`);
  }
  addProducto(producto: Producto) {
    return this.httpClient.post<Producto>(`${this.url}/productos`, producto);
  }
  updateProducto(producto: Producto) {
    return this.httpClient.put<Producto>(`${this.url}/productos`, producto);
  }
  deleteProducto(id: number) {
    return this.httpClient.delete<Producto>(`${this.url}/productos/${id}`);
  }
  //Metodos de Clientes
  getCliente() {
    return this.httpClient.get<Cliente[]>(`${this.url}/Clientes/ObtenerClientes`);
  }
  getClientePorId(id: number) {
    return this.httpClient.get<Cliente>(`${this.url}/Clientes/${id}`);
  }
  addCliente(cliente: Cliente) {
    return this.httpClient.post<Cliente>(`${this.url}/Clientes/GuardarCliente`, cliente);
  }
  updateCliente(cliente: Cliente) {
    return this.httpClient.put<Cliente>(`${this.url}/Clientes/Actualizar`, cliente);
  }
  deleteCliente(id: number) {
    return this.httpClient.delete<Cliente>(`${this.url}/Clientes/${id}`);
  }
  //Metodos de Empleados
  getEmpleado() {
    return this.httpClient.get<Empleado[]>(`${this.url}/empleados`);
  }
  getEmpleadosPorId(id: number) {
    return this.httpClient.get<Empleado>(`${this.url}/empleados/${id}`);
  }
  addEmpleado(empleado: Empleado) {
    return this.httpClient.post<Empleado>(`${this.url}/empleados`, empleado);
  }
  updateEmpleado(empleado: Empleado) {
    return this.httpClient.put<Empleado>(`${this.url}/empleados`, empleado);
  }
  deleteEmpleado(id: number) {
    return this.httpClient.delete<Empleado>(`${this.url}/empleados/${id}`);
  }
}

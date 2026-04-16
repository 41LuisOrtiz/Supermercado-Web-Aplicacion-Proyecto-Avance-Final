import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiSupermercado } from '../../Services/api-supermercado';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  constructor(private apiSupermercado: ApiSupermercado, private router: Router) { }

  totalProductos: number = 0;
  totalCategorias: number = 0;
  totalClientes: number = 0;
  totalEmpleados: number = 0;

  ngOnInit(): void {
    this.apiSupermercado.getProductos().subscribe((data) => {
      this.totalProductos = data.length;
    });
    this.apiSupermercado.getCategorias().subscribe((data) => {
      this.totalCategorias = data.length;
    });
    this.apiSupermercado.getCliente().subscribe((data) => {
      this.totalClientes = data.length;
    });
    this.apiSupermercado.getEmpleado().subscribe((data) => {
      this.totalEmpleados = data.length;
    });
  }
}

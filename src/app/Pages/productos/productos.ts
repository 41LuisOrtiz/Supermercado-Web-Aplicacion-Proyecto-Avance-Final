import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../Models/producto';
import { Categoria } from '../../Models/categoria';
import { ApiSupermercado } from '../../Services/api-supermercado';
import Swal from 'sweetalert2';

declare var bootstrap: any;

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Productos implements OnInit {
  public productos: Producto[] = [];
  public categorias: Categoria[] = [];
  public modal: any;

  // Propiedades vinculadas al formulario
  public productoId: number = 0;
  public nombre: string = '';
  public precio: number = 0;
  public stock: number = 0;
  public idCategoria: number = 0;
  public nombreCategoria: string = '';
  public activo: boolean = true;
  public nombreBuscar: string = '';

  public accionModal: string = 'Guardar';

  constructor(private api: ApiSupermercado, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.obtenerProductos();
    this.obtenerCategorias();
  }

  ngAfterViewInit(): void {
    const el = document.getElementById('modalProductos');
    if (el) this.modal = new bootstrap.Modal(el);
  }
  obtenerNombreCategoria(id: number): string {
    const categoria = this.categorias.find(c => c.categoriaId === id);
    return categoria ? categoria.nombreCategoria : '';
  }
  buscarProducto(): void {
    this.api.getProductos().subscribe({
      next: (data) => {
        this.productos = data.filter(p => p.nombreProducto.toLowerCase().includes(this.nombreBuscar.toLowerCase()));
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }
  obtenerCategorias(): void {
    this.api.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }
  obtenerProductos(): void {
    this.api.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  guardarProducto(): void {
    if (this.accionModal.toUpperCase() === 'GUARDAR') {
      this.agregarProducto();
    } else {
      this.actualizarProducto();
    }
  }

  agregarProducto(): void {
    const producto = new Producto(
      0,
      this.nombre,
      this.precio,
      this.stock,
      this.idCategoria,
      this.activo
    );

    this.api.addProducto(producto).subscribe({
      next: () => {
        this.obtenerProductos();
        this.cerrarModal();
        Swal.fire({
          title: 'Producto agregado exitosamente',
          icon: 'success',
        });
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  actualizarProducto(): void {
    const producto = new Producto(
      this.productoId,
      this.nombre,
      this.precio,
      this.stock,
      this.idCategoria,
      this.activo
    );

    this.api.updateProducto(producto).subscribe({
      next: () => {
        this.obtenerProductos();
        this.cerrarModal();
        Swal.fire({
          title: 'Producto actualizado exitosamente',
          icon: 'success',
        });
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  eliminarProducto(id: number): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción inactiva el producto',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.api.deleteProducto(id).subscribe({
          next: () => {
            this.obtenerProductos();
            Swal.fire({
              title: 'Producto eliminado exitosamente',
              icon: 'success',
            });
          },
          error: (error) => {
            console.log(error);
          },
        });
      }
    });
  }

  // --- Modal ---

  abrirModalGuardarProducto(): void {
    this.accionModal = 'Guardar';
    this.inicializarControles();
    this.abrirModal();
  }

  prepararEdicion(producto: Producto): void {
    this.accionModal = 'Actualizar';
    this.productoId = producto.productoId;
    this.nombre = producto.nombreProducto;
    this.precio = producto.precio;
    this.stock = producto.stock;
    this.idCategoria = producto.idCategoria;
    this.activo = producto.activo;
    this.abrirModal();
  }

  abrirModal(): void {
    this.modal.show();
  }

  cerrarModal(): void {
    this.modal.hide();
  }

  inicializarControles(): void {
    this.productoId = 0;
    this.nombre = '';
    this.precio = 0;
    this.stock = 0;
    this.idCategoria = 0;
    this.activo = true;
  }
}

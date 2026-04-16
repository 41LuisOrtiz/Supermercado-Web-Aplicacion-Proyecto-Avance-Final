import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Categoria } from '../../Models/categoria';
import { ApiSupermercado } from '../../Services/api-supermercado';
import Swal from 'sweetalert2';

declare var bootstrap: any;

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Categorias implements OnInit {

  public categorias: Categoria[] = [];
  public modal: any;

  // Propiedades vinculadas al formulario
  public categoriaIdVar: number = 0;
  public nombreCategoriaVar: string = '';
  public descripcionVar: string = '';
  public activoVar: boolean = true;
  public nombreBuscar: string = '';

  public accionModal: string = 'Guardar';

  constructor(private api: ApiSupermercado, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.obtenerCategorias();
  }

  ngAfterViewInit(): void {
    const el = document.getElementById('modalCategorias');
    if (el) this.modal = new bootstrap.Modal(el);
  }

  // --- CRUD ---

  buscarCategoria(): void {
    this.api.getCategorias().subscribe({
      next: (data) => {
        this.categorias = data.filter(c => c.nombreCategoria.toLowerCase().includes(this.nombreBuscar.toLowerCase()));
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

  guardarCategoria(): void {
    if (this.accionModal.toUpperCase() === 'GUARDAR') {
      this.agregarCategoria();
    } else {
      this.actualizarCategoria();
    }
  }

  agregarCategoria(): void {
    //generar nuevo id
    this.categoriaIdVar = this.categorias.length + 1;
    const categoria = new Categoria(
      this.categoriaIdVar,
      this.nombreCategoriaVar,
      this.descripcionVar,
      this.activoVar
    );

    this.api.addCategoria(categoria).subscribe({
      next: (data) => {
        this.obtenerCategorias();
        this.cerrarModal();
        Swal.fire({
          title: 'Categoría agregada exitosamente',
          icon: 'success',
        });
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  actualizarCategoria(): void {
    const categoria = new Categoria(
      this.categoriaIdVar,
      this.nombreCategoriaVar,
      this.descripcionVar,
      this.activoVar
    );

    this.api.updateCategoria(categoria).subscribe({
      next: () => {
        this.obtenerCategorias();
        this.cerrarModal();
        Swal.fire({
          title: 'Categoría actualizada exitosamente',
          icon: 'success',
        });
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  // --- Modal ---

  abrirModalGuardarCategoria(): void {
    this.inicializarControles();
    this.abrirModal();
  }

  prepararEdicion(categoria: Categoria): void {
    this.accionModal = 'Actualizar';
    this.categoriaIdVar = categoria.categoriaId;
    this.nombreCategoriaVar = categoria.nombreCategoria;
    this.descripcionVar = categoria.descripcion;
    this.activoVar = categoria.activo;
    this.abrirModal();
  }

  abrirModal(): void {
    this.modal.show();
  }

  cerrarModal(): void {
    this.modal.hide();
  }

  inicializarControles(): void {
    this.categoriaIdVar = 0;
    this.nombreCategoriaVar = '';
    this.descripcionVar = '';
    this.activoVar = true;
  }
}

import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Empleado } from '../../Models/Empleado';
import { ApiSupermercado } from '../../Services/api-supermercado';
import Swal from 'sweetalert2';

declare var bootstrap: any;

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empleados.html',
  styleUrl: './empleados.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Empleados implements OnInit {
  public empleados: Empleado[] = [];
  public modal: any;

  // Propiedades vinculadas al formulario
  public empleadoId: number = 0;
  public nombre: string = '';
  public apellido: string = '';
  public cargo: string = '';
  public fechaContratacion: string = '';
  public activo: boolean = true;
  public nombreBuscar: string = '';

  public accionModal: string = 'Guardar';

  constructor(private api: ApiSupermercado, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.obtenerEmpleados();
  }

  ngAfterViewInit(): void {
    const el = document.getElementById('modalEmpleados');
    if (el) this.modal = new bootstrap.Modal(el);
  }


  // --- CRUD ---

  buscarEmpleado(): void {
    this.api.getEmpleado().subscribe({
      next: (data) => {
        this.empleados = data.filter(e => 
          e.nombreEmpleado.toLowerCase().includes(this.nombreBuscar.toLowerCase()) || 
          e.apellidoEmpleado.toLowerCase().includes(this.nombreBuscar.toLowerCase())
        );
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  obtenerEmpleados(): void {
    this.api.getEmpleado().subscribe({
      next: (data) => {
        this.empleados = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  guardarEmpleado(): void {
    if (this.accionModal.toUpperCase() === 'GUARDAR') {
      this.agregarEmpleado();
    } else {
      this.actualizarEmpleado();
    }
  }

  agregarEmpleado(): void {
    const empleado = new Empleado(
      0,
      this.nombre,
      this.apellido,
      this.cargo,
      this.fechaContratacion,
      this.activo
    );

    this.api.addEmpleado(empleado).subscribe({
      next: () => {
        this.obtenerEmpleados();
        this.cerrarModal();
        Swal.fire({
          title: 'Empleado agregado exitosamente',
          icon: 'success',
        });
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }
  eliminarEmpleado(id: number): void {

    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción inactiva al empleado',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.api.deleteEmpleado(id).subscribe({
          next: () => {
            this.obtenerEmpleados();
            Swal.fire({
              title: 'Empleado eliminado exitosamente',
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
  actualizarEmpleado(): void {
    const empleado = new Empleado(
      this.empleadoId,
      this.nombre,
      this.apellido,
      this.cargo,
      this.fechaContratacion,
      this.activo
    );

    this.api.updateEmpleado(empleado).subscribe({
      next: () => {
        this.obtenerEmpleados();
        this.cerrarModal();
        Swal.fire({
          title: 'Empleado actualizado exitosamente',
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

  abrirModalGuardarEmpleado(): void {
    this.accionModal = 'Guardar';
    this.inicializarControles();
    this.abrirModal();
  }

  prepararEdicion(empleado: Empleado): void {
    this.accionModal = 'Actualizar';
    this.empleadoId = empleado.empleadoId;
    this.nombre = empleado.nombreEmpleado;
    this.apellido = empleado.apellidoEmpleado;
    this.cargo = empleado.cargo;
    this.fechaContratacion = empleado.fechaContratacion;
    this.activo = empleado.activo;
    this.abrirModal();
  }

  abrirModal(): void {
    this.modal.show();
  }

  cerrarModal(): void {
    this.modal.hide();
  }

  inicializarControles(): void {
    this.empleadoId = 0;
    this.nombre = '';
    this.apellido = '';
    this.cargo = '';
    this.fechaContratacion = '';
    this.activo = true;
  }
}


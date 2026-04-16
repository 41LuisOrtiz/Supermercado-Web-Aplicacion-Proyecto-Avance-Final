import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../Models/cliente';
import { ApiSupermercado } from '../../Services/api-supermercado';
import Swal from 'sweetalert2';

declare var bootstrap: any;

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Clientes implements OnInit {
  public clientes: Cliente[] = [];
  public modal: any;

  // Propiedades vinculadas al formulario
  public clienteId: number = 0;
  public nombreCliente: string = '';
  public apellidoCliente: string = '';
  public correoElectronico: string = '';
  public telefono: string = '';
  public rtn: string = '';
  public activo: boolean = true;
  public nombreBuscar: string = '';

  public accionModal: string = 'Guardar';

  constructor(private api: ApiSupermercado, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.obtenerClientes();
  }

  ngAfterViewInit(): void {
    const el = document.getElementById('modalClientes');
    if (el) this.modal = new bootstrap.Modal(el);
  }

  // --- CRUD ---

  buscarCliente(): void {
    this.api.getCliente().subscribe({
      next: (data) => {
        this.clientes = data.filter(c => 
          c.nombreCliente.toLowerCase().includes(this.nombreBuscar.toLowerCase()) || 
          c.apellidoCliente.toLowerCase().includes(this.nombreBuscar.toLowerCase())
        );
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  obtenerClientes(): void {
    this.api.getCliente().subscribe({
      next: (data) => {
        this.clientes = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  guardarCliente(): void {
    if (this.accionModal.toUpperCase() === 'GUARDAR') {
      this.agregarCliente();
    } else {
      this.actualizarCliente();
    }
  }
  eliminarCliente(id: number): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Esta acción inactiva al cliente',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.api.deleteCliente(id).subscribe({
          next: () => {
            this.obtenerClientes();
            Swal.fire({
              title: 'Cliente eliminado exitosamente',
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
  agregarCliente(): void {
    const cliente = new Cliente(
      0,
      this.nombreCliente,
      this.apellidoCliente,
      this.rtn,
      this.correoElectronico,
      this.telefono,
      this.activo
    );
    this.api.addCliente(cliente).subscribe({
      next: () => {
        this.obtenerClientes();
        this.cerrarModal();
        Swal.fire({
          title: 'Cliente agregado exitosamente',
          icon: 'success',
        });
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => { },
    });
  }

  actualizarCliente(): void {
    const cliente = new Cliente(
      this.clienteId,
      this.nombreCliente,
      this.apellidoCliente,
      this.rtn,
      this.correoElectronico,
      this.telefono,
      this.activo
    );

    this.api.updateCliente(cliente).subscribe({
      next: () => {
        this.obtenerClientes();
        this.cerrarModal();
        Swal.fire({
          title: 'Cliente actualizado exitosamente',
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

  abrirModalGuardarCliente(): void {
    this.accionModal = 'Guardar';
    this.inicializarControles();
    this.abrirModal();
  }

  prepararEdicion(cliente: Cliente): void {
    this.accionModal = 'Actualizar';
    this.clienteId = cliente.clienteId;
    this.nombreCliente = cliente.nombreCliente;
    this.apellidoCliente = cliente.apellidoCliente;
    this.rtn = cliente.rtn;
    this.correoElectronico = cliente.correoElectronico;
    this.telefono = cliente.telefono;
    this.activo = cliente.activo;
    this.abrirModal();
  }

  abrirModal(): void {
    this.modal.show();
  }

  cerrarModal(): void {
    this.modal.hide();
  }

  inicializarControles(): void {
    this.clienteId = 0;
    this.nombreCliente = '';
    this.apellidoCliente = '';
    this.correoElectronico = '';
    this.telefono = '';
    this.rtn = '';
    this.activo = true;
  }
}
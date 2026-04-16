export class Empleado {
    empleadoId: number;
    nombreEmpleado: string;
    apellidoEmpleado: string;
    cargo: string;
    fechaContratacion: string;
    activo: boolean;

    constructor(empleadoId: number, nombreEmpleado: string, apellidoEmpleado: string, cargo: string, fechaContratacion: string, activo: boolean) {
        this.empleadoId = empleadoId;
        this.nombreEmpleado = nombreEmpleado;
        this.apellidoEmpleado = apellidoEmpleado;
        this.cargo = cargo;
        this.fechaContratacion = fechaContratacion;
        this.activo = activo;
    }
}
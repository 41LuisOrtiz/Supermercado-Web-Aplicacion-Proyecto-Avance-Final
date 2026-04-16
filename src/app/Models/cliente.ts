export class Cliente {
    clienteId: number;
    nombreCliente: string;
    apellidoCliente: string;
    rtn: string;
    correoElectronico: string;
    telefono: string;
    activo: boolean;
    // constructor
    constructor(clienteId: number, nombreCliente: string, apellidoCliente: string, rtn: string, correoElectronico: string, telefono: string, activo: boolean) {
        this.clienteId = clienteId;
        this.nombreCliente = nombreCliente;
        this.apellidoCliente = apellidoCliente;
        this.rtn = rtn;
        this.correoElectronico = correoElectronico;
        this.telefono = telefono;
        this.activo = activo;
    }
}
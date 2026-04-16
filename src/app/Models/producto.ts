export class Producto {
    productoId: number;
    nombreProducto: string;
    precio: number;
    stock: number;
    idCategoria: number;
    activo: boolean;

    constructor(productoId: number, nombreProducto: string, precio: number, stock: number, idCategoria: number, activo: boolean) {
        this.productoId = productoId;
        this.nombreProducto = nombreProducto;
        this.precio = precio;
        this.stock = stock;
        this.idCategoria = idCategoria;
        this.activo = activo;
    }
}
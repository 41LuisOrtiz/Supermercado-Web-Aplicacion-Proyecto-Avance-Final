export class Categoria {
    categoriaId: number;
    nombreCategoria: string;
    descripcion: string;
    activo: boolean;

    constructor(categoriaId: number, nombreCategoria: string, descripcion: string, activo: boolean) {
        this.categoriaId = categoriaId;
        this.nombreCategoria = nombreCategoria;
        this.descripcion = descripcion;
        this.activo = activo;
    }
}
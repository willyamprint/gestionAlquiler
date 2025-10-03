export class Producto {
    id?: number | undefined | null;
    nombre?: string | undefined | null;
    marca?: string | undefined | null;
    caracteristicas?: string | undefined | null;
    precio?: number | undefined | null;
    estado?: string | undefined | null;
    alquilador_id?: number | undefined | null;

    constructor(id?:number, nombre?:string, marca?:string, caracteristicas?:string, precio?:number, estado?:string, alquilador_id?:number) {
        this.id = id;
        this.nombre = nombre;
        this.marca = marca;
        this.caracteristicas = caracteristicas;
        this.precio = precio;
        this.estado = estado;
        this.alquilador_id = alquilador_id;
    }

}




// creamos el modelo de pedido, agregamos sus atributos y creamos su constructor //
export class Cliente {
    id?: number | null | undefined;
    nombre?: string | null | undefined;
    telefono?: number | null | undefined;
    direccion?: string | null | undefined;
    user_id?: number | null | undefined;

    constructor(id?: number, nombre?: string, telefono?: number, direccion?: string, user_id?: number) {
        this.id = id;
        this.nombre = nombre;
        this.telefono = telefono;
        this.direccion = direccion;
        this.user_id = user_id;    
    }
}

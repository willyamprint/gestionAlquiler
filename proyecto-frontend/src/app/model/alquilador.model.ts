export class Alquilador {
    id?: number | null | undefined;
    nombre?: string | null | undefined;
    telefono?: number | null | undefined;
    user_id?: number | null | undefined;

    constructor(id?: number, nombre?: string, telefono?: number, user_id?: number) {
        this.id = id;
        this.nombre = nombre;
        this.telefono = telefono;
        this.user_id = user_id;
    }
}

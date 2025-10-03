export class Role {
    id?: number | undefined | null;
    descripcion: string | null | undefined;


    constructor(id?: number, descripcion?: string) {
        this.id = id;
        this.descripcion = descripcion;
        
    }
}



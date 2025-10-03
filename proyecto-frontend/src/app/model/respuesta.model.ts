import { Role } from "./role.model"; // importamos el modelo de role //

export class Respuesta {   // la repuesta va a tener un token y un rol //
    token: string;
    role: Role;
// setItem solo recibe cadena, entonces para no tener problemas con la inicializacion, se difine un constructor en el cual asignamos el valor por defecto que va tener la respuesta
    constructor(private value : string) {
        this.token = value;
        // definimos los roles //
        this.role = {'descripcion': 'Admin'};
        this.role = {'descripcion': 'alquilador'};
        this.role = {'descripcion': 'cliente'};
    }
}

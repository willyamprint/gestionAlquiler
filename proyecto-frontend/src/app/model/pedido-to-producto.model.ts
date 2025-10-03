
export class PedidoToProducto {
    static Cliente = class {
        id?: number | null | undefined;
        nombre?: string | null | undefined;
        telefono?: number | null | undefined;
        direccion?: string | null | undefined;
        user_id?: number | null | undefined;
        user?: {
            id?: number | null | undefined;
            name?: string | null | undefined;
            email?: string | null | undefined;
            email_verified_at?: string | null | undefined;
            role_id?: number | null | undefined;
        };
    
        constructor(
            id?: number,
            nombre?: string,
            telefono?: number,
            direccion?: string,
            user_id?: number,
            user?: {
                id?: number;
                name?: string;
                email?: string;
                email_verified_at?: string | null;
                role_id?: number;
            }
        ) {
            this.id = id;
            this.nombre = nombre;
            this.telefono = telefono;
            this.direccion = direccion;
            this.user_id = user_id;
            this.user = user;
        }
    }
    
    
    static Pedido = class {
        id?: number | null | undefined;
        fecha_entrega?: string | null | undefined;
        fecha_devolucion?: string | null | undefined;
        metodo_de_pago?: string | null | undefined;
        finalizado?: boolean | null | undefined;
        cliente_id?: number | null | undefined;
        pivot?: {
            producto_id?: number | null | undefined;
            pedido_id?: number | null | undefined;
        };
        //clientes?: Cliente[] ;// Propiedad para el cliente asociado al pedido //
    
        constructor(
            id?: number,
            fecha_entrega?: string,
            fecha_devolucion?: string,
            metodo_de_pago?: string,
            finalizado?: boolean,
            cliente_id?: number,
            pivot?: { producto_id?: number; pedido_id?: number },
        ) {
            this.id = id;
            this.fecha_entrega = fecha_entrega;
            this.fecha_devolucion = fecha_devolucion;
            this.metodo_de_pago = metodo_de_pago;
            this.finalizado = finalizado;
            this.cliente_id = cliente_id;
            this.pivot = pivot;
        }
    }
    
    static Producto = class {
        id?: number | null;
        nombre?: string | null;
        marca?: string | null;
        caracteristicas?: string | null;
        precio?: number | null;
        estado?: string | null;
        alquilador_id?: number | null;
        //pedidos?: Pedido[] | null;
    
        constructor(
            id?: number | null,
            nombre?: string | null,
            marca?: string | null,
            caracteristicas?: string | null,
            precio?: number | null,
            estado?: string | null,
            alquilador_id?: number | null,
        ) {
            this.id = id;
            this.nombre = nombre;
            this.marca = marca;
            this.caracteristicas = caracteristicas;
            this.precio = precio;
            this.estado = estado;
            this.alquilador_id = alquilador_id;
        }
    }
    
    
    
}


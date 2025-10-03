import { Producto } from "./producto.model";

// creamos el modelo de pedido, agregamos sus atributos y creamos su constructor //
export class Pedido {
    id?: number | null | undefined;
    fecha_entrega?: Date | null | undefined;
    fecha_devolucion?: Date | null | undefined;
    metodo_de_pago?: number | null | undefined;
    cliente_id?: number | null | undefined;
    finalizado?: boolean | null | undefined;

    productos?: Producto[] = []; // agregamos un array de productos al modelo //

    constructor(id?: number, fecha_entrega?: Date, fecha_devolucion?: Date, metodo_de_pago?: number, cliente_id?: number ) {
        this.id = id
        this.fecha_entrega = fecha_entrega;
        this.fecha_devolucion = fecha_devolucion;
        this.metodo_de_pago = metodo_de_pago;
        this.cliente_id = cliente_id;
    }



}

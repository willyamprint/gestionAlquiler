import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'; // se importa el httpClient, y se agrega como inyectable en el constructor, sumado a eso se tiene que importar los headers//
import { Observable } from 'rxjs'; // se importa el observable, encargado de gestionar las peticiones //
import { Pedido } from '../model/pedido.model'; // importamos el modelo de pedido

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  //Url de conexion a la que se va a conectar //
  url = 'http://localhost:8000/api/pedido';

  constructor(private http: HttpClient) { }

  getHeader(token:any) { //creamos un encabezado el cual va a recibir un token //
    const headers = new HttpHeaders({ //definimos una constante de encabrzado la cual la vamos a generar por httpheaders, que antes importamos //
      'Content-Type' : 'application/json', //especifica el tipo de medio o MIME del recurso que se está enviando. En este caso, application/json indica que el contenido es un objeto JSON, lo que permite al servidor o al cliente interpretar correctamente los datos//
      'Authorization' : 'Bearer ' + token // definimos la autorizacion //  
    }); 
    return {'headers': headers}; // retornamos el objeto del encabezado //

  }

  getPedidos(token:any):Observable<any> { //realizamos la peticion para llamar a los pedidos // // cuando nos soliciten el pedido nos tienen que enviar un token //
    let options = this.getHeader(token); // creamos una variable opciones que la va a procesar el header y le enviamos el token como argumento //
    return this.http.get(this.url, options) // el cual nos va a retornar el pedido a la url //
  }

  getPedido(token:any, id:any):Observable<any> { //realizamos la peticion para llamar a los pedidos // // cuando nos soliciten el pedido nos tienen que enviar un token //
    let options = this.getHeader(token); // creamos una variable opciones que la va a procesar el header y le enviamos el token como argumento //
    return this.http.get(this.url+"/"+id, options) // el cual nos va a retornar el pedido a la url //
  }

  addPedido(token:any, pedido:Pedido): Observable<any> {
    let options = this.getHeader(token);
    return this.http.post(this.url, pedido, options);
  }
  deletePedido(token:any, id: string): Observable<any> {
    let options = this.getHeader(token);
    return this.http.delete(this.url+"/"+ id, options); // agregar //
  }

  getProductosDisponibles(token:any, id:any):Observable<any> { //realizamos la peticion para llamar a los pedidos // // cuando nos soliciten el pedido nos tienen que enviar un token //
    let options = this.getHeader(token); // creamos una variable opciones que la va a procesar el header y le enviamos el token como argumento //
    return this.http.get(this.url+"/getProductosDisponibles/"+id, options) // el cual nos va a retornar el pedido a la url //
  }

  addPedidoToProducto(token: any, pedido_id: any, producto_id:any): Observable<any> {
    let options = this.getHeader(token);
    return this.http.get(`${this.url}/addProducto/${pedido_id}/${producto_id}`,options);
  }

  // Eliminar un producto de un pedido //
  deleteProductoFromPedido(token:any, pedido_id: any, producto_id: any): Observable<any> {
    let options = this.getHeader(token);
    return this.http.delete(`${this.url}/delProducto/${pedido_id}/${producto_id}`, options);
  }

  finalizarPedido(token:any, pedido_id:any): Observable<any> {
    let options = this.getHeader(token);
    return this.http.get(`${this.url}/finalizarPedido/${pedido_id}`, options);
  }

  getPedidosByAlquilador(token:any, alquilador_id:any) {
    let options = this.getHeader(token);
    return this.http.get(`${this.url}/getPedidosByAlquilador/${alquilador_id}`, options);
  }
}

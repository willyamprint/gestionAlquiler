import { Injectable } from '@angular/core';
import { Producto } from '../model/producto.model'; // se importa el modelo //
import { HttpClient, HttpHeaders } from '@angular/common/http'; // se importa el httpClient //
import { Observable } from 'rxjs'; // se importa el observable, encargado de gestionar las peticiones //

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  //Url de conexion a la que se va a conectar //
  url = 'http://localhost:8000/api/producto';

  constructor(private http: HttpClient) { } //se necesita la instancia del cliente http, que es donde vamos a generar peticiones //
  
  getHeader(token:any) { //creamos un encabezado el cual va a recibir un token //
    const headers = new HttpHeaders({ //definimos una constante de encabezado la cual la vamos a generar por httpheaders, que antes importamos //
      'Content-Type' : 'application/json', //especifica el tipo de medio o MIME del recurso que se está enviando. En este caso, application/json indica que el contenido es un objeto JSON, lo que permite al servidor o al cliente interpretar correctamente los datos//
      'Authorization' : 'Bearer ' + token // definimos la autorizacion //  
    }); 
    return {'headers': headers}; // retornamos el objeto del encabezado //
  }

  getProductos(token:any): Observable<any> { // se coloca 'any ya que la respuesta puede variar dependiendo de la asignacion' //
    let options = this.getHeader(token);
    return this.http.get(this.url, options); // con el HTTP se pueden trabajar todos los metodos, en este caso usamos get para llamar los datos // 
    // el servicio es usado por un componente, en este caso es producto/index, es por eso que debemos importar el servicio //
  } 

  addProducto(token:any,producto: Producto): Observable<any> {
    let options = this.getHeader(token);
    return this.http.post(this.url, producto, options); //retornamos por medio de un post para la creacion de un nuevo producto, enviandole un producto como argumento//

  }
  
  deleteProducto(token:any, id: string): Observable<any> {
    let options = this.getHeader(token);
    return this.http.delete(this.url+"/"+ id, options); // agregar //
  }

  pedidoAlquiladorProducto(token:any) {
    let options = this.getHeader(token);
    return this.http.get(`${this.url}s/pedidoConProducto`, options); //s//
  }

  restriccionProducto(token:any, producto: Producto): Observable<any> {
    let options = this.getHeader(token);
    return this.http.post(`${this.url}${producto.id}`, { estado: 'no disponible' }, options);
  }

  cambiarEstadoProducto(token: any, producto_id: any): Observable<any> {
    let options = this.getHeader(token);
    return this.http.post(`${this.url}/cambiarEstadoProducto/${producto_id}`, {}, options);     // Realizamos una solicitud POST para cambiar el estado del producto //

  }
  
  
}



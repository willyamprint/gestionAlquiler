import { Injectable } from '@angular/core';
import { Cliente } from '../model/cliente.model'; // importamos el modelo de cliente //
import { HttpClient, HttpHeaders } from '@angular/common/http'; // se importa el httpClient, y se agrega como inyectable en el constructor, sumado a eso se tiene que importar los headers//
import { Observable } from 'rxjs'; // se importa el observable, encargado de gestionar las peticiones //

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
   //Url de conexion a la que se va a conectar //
   url = 'http://localhost:8000/api/cliente';

  constructor(private http: HttpClient) { } // mencionamos el http client //
  getHeader(token:any) { //creamos un encabezado el cual va a recibir un token //
    const headers = new HttpHeaders({ //definimos una constante de encabezado la cual la vamos a generar por httpheaders, que antes importamos //
      'Content-Type' : 'application/json', //especifica el tipo de medio o MIME del recurso que se está enviando. En este caso, application/json indica que el contenido es un objeto JSON, lo que permite al servidor o al cliente interpretar correctamente los datos//
      'Authorization' : 'Bearer ' + token // definimos la autorizacion //  
    }); 
    return {'headers': headers}; // retornamos el objeto del encabezado //

  }

  getClientes(token:any):Observable<any> { //realizamos la peticion para llamar a los clientes // // cuando nos soliciten el cliente nos tienen que enviar un token //
    let options = this.getHeader(token); // creamos una variable opciones que la va a procesar el header y le enviamos el token como argumento //
    return this.http.get(this.url, options) // el cual nos va a retornar el cliente a la url //
  }

  deleteCliente(token:any, id: string): Observable<any> {
    let options = this.getHeader(token);
    return this.http.delete(this.url+"/"+ id, options); // agregar //
  }

}

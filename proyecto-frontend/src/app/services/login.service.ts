import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // importamos //
import { Respuesta } from '../model/respuesta.model'; // importamos el modelo de respuesta //
import { Observable } from 'rxjs'; // importamos //

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  url = 'http://localhost:8000/api/'; // dejam os la url hasta "api" ya que se van a realizar dos procesos: login y logout //

  constructor(private http: HttpClient) { }

  login(email: any, password: any) : Observable<any> { // definimos el login que va a tener dos argumentos, luego le agregamos el observable //
    return this.http.post(this.url+"login", {email, password}) // retornamos la respuesta http por metodo post de la url, como la url solo llega hasta "api" le agregamos el "login" //

  }
  registro(data: {email: any, password: any, name:any, role_id:any}): Observable<any> {
    return this.http.post(this.url+"registrar", data);
  }

}

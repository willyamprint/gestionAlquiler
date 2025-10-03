import { Component } from '@angular/core';
import { LoginService } from '../../services/login.service'; // importamos y lo mencionamos en el provider //
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms'; // importamos para realizar el formulario de login //
import { Router } from '@angular/router'; // importamos el "Router para realizar una redireccion" //
import { Respuesta } from '../../model/respuesta.model'; // importamos la respuesta que vamos a trabajar //
import { ProductoService } from '../../services/producto.service';
import { Pedido } from '../../model/pedido.model';
import { PedidoService } from '../../services/pedido.service';
@Component({
  selector: 'app-body',
  standalone: true,
  imports: [ReactiveFormsModule], // importamos los fromularios reactivos //
  providers: [LoginService, ProductoService, PedidoService], // mencionado el servicio // 
  templateUrl: './body.component.html',
  styleUrl: './body.component.scss'
})
export class BodyComponent {

  loginForm : FormGroup // declaramos la propiedad con el tipo adeacuado para realizar login que vendria siendo formGroup // 

  respuesta : Respuesta | null = null; // definimos la respuesta y el toquen //
  token : string | null = null; 
  role : string | null = null; 


  constructor(private router: Router, private loginService: LoginService, private fb:FormBuilder, private productoService: ProductoService, private pedidoService: PedidoService) { // creamos el constructor y definimos las importaciones que utilizaremos //

  this.loginForm = this.fb.group({ // creamos el formulario lo que inicializara los controles del formulario donde agregaremos los campos //
    email: '', 
    password: '',
  });

  }

  // realizamos una validacion acerca del token, si el token existe nos desplazamos hacia la ruta requerida //
  ngOnInit():void {                             
    this.token = localStorage.getItem('token');
    if (this.token) {
      this.role = localStorage.getItem('role');
      if (this.role==null || this.role != 'cliente') {
        this.router.navigate(['/producto/index']);
      }else {
        this.router.navigate(['/pedido/index']);
      }
      
    }
  }

  

  login(): void { // definimos el metodo login el cual no va a retornar un valor, y este se encargara de gestionar el login //
    this.loginService.login(this.loginForm.get('email')?.value,
                            this.loginForm.get('password')?.value).subscribe( // utilizamos el servicio de login, le definimos el login, luego llamamos al formulario el cual recibira la informacion por get //
                              data => {
                                this.respuesta  = data; // la data que se recibe se la asignamos a la variable respuesta //
                                if (this.respuesta != null) {
                                  localStorage.setItem('token', this.respuesta.token);
                                  //let role : string = this.respuesta.role?.descripcion | 'cliente'; //
                                  let role : string = (this.respuesta.role?.descripcion)?this.respuesta.role?.descripcion:'cliente'; // asignamos a cliente //
                                  localStorage.setItem('role', role);
                                  window.location.reload();
                                  // si la espuesta es difente a null, vamos a utilizar un componente para validar en el ngOnInit, utilizando el localStorage que es como un tipo de cookie en el navegador, el cual le fijamos un "item", y le fijamos un token, el cual esta en la respuesta, donde va a quedar la key almacenada //
                                }
                              },
                              err => {console.log(err)
                                alert("Usuario o contraseña incorrectas, no se puede ingresar");
                              }
                              
                            );
  }  
  


}

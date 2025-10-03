import { Component } from '@angular/core';
import { Router } from '@angular/router'; // importamos el router y lo mencionamos en el constructor //
import { LoginService } from '../../services/login.service'; // importamos el servicio y lo incluimos en el providers, y en el constructor //
import { CommonModule } from '@angular/common'; // se importa para que sirva la funcion "*ngIf" en el HTML //

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  providers:[LoginService],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {
  token : string | null = null; // inicializamos la variable token de tipo cadena la cual sera nula //
  role : string | null = null; // inicializamos la variable role de tipo cadena la cual sera nula //


  constructor(private router: Router, private loginService: LoginService) {

  }
  ngOnInit():void {
    if(this.token == null) { // validamos si el token esta cargado, de no estarlo, lo cargamos con el localStorage //
      this.token = localStorage.getItem('token'); // recuperamos el token //
      this.role = localStorage.getItem('role'); // recuperamos el token //
    }
  }

  logout():void {

    localStorage.clear(); // se limpia lo que hay en el localStorage //
    window.location.reload();
  }

}

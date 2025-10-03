import { Component } from '@angular/core';
import { Alquilador } from '../../model/alquilador.model';
import { AlquiladorService } from '../../services/alquilador.service'; // se importa el servicio y se menciona en el providers //
import { CommonModule } from '@angular/common'; // se importa el commonModule en los imports para que funcione el *ngFor //
import { Router } from '@angular/router'; //importamos el router //



@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule],
  providers:[AlquiladorService],
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss'
})
export class IndexComponent {
  listaAlquiladores: Alquilador[] = [];   //creamos una variable lista que va a ser del tipo cliente que va a ser un arreglo vacio, donde almacenaremos los datos //
  token: string | null = null; // creamos el token que va a ser de tipo cadena y nulo //
  role: string | null = null; // creamos el role que va a ser de tipo cadena y nulo //

  constructor(private alquiladorService: AlquiladorService, private router: Router) { // creamos el constructor //
  }

  ngOnInit(): void {
   
    if (this.token == null) {
      this.token = localStorage.getItem('token'); // recuperamos el token //  
    }
    if(!this.token) {
      this.router.navigate(['/home/body']); // si el token no existe, nos movemos hacia el home/body //
    } else {
      this.mostrarDatos(); // si no solicitamos la carga de del contenido //
    }

  }
  mostrarDatos(): void {
    this.alquiladorService.getAlquiladores(this.token).subscribe(data=>{
      this.listaAlquiladores = data;
    }, err =>{
  console.log(err);
    }); 
  }

  eliminarAlquilador(id:any): void {
    this.alquiladorService.deleteAlquilador(this.token, id).subscribe(data=>{ // agregar //
      window.location.reload();
      this.mostrarDatos();
    }, err => {
      console.log(err);
  })
}}
import { Component } from '@angular/core';
import { ClienteService } from '../../services/cliente.service'; //importamos el servicio //
import { Router } from '@angular/router'; //importamos el router //
import { Cliente } from '../../model/cliente.model'; //importamos el modelo //
import { CommonModule } from '@angular/common'; // se importa el commonModule para el *ngFor //



@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule], // importamis el common module //
  providers: [ClienteService], // importamos el servicio // 
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss'
})
export class IndexComponent {

  listaClientes: Cliente[] = [];   //creamos una variable lista que va a ser del tipo cliente que va a ser un arreglo vacio, donde almacenaremos los datos //
  token: string | null = null; // creamos el token que va a ser de tipo cadena y nulo //
  role: string | null = null; // creamos el role que va a ser de tipo cadena y nulo //

  constructor(private clienteService: ClienteService, private router: Router) { // creamos el constructor //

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
    this.clienteService.getClientes(this.token).subscribe(data=>{
      this.listaClientes = data;
      console.log(data);
    }, err =>{
  console.log(err);
    }); 
  }
  
  eliminarCliente(id:any): void {
    this.clienteService.deleteCliente(this.token, id).subscribe(data=>{ // agregar //
      this.mostrarDatos();
      console.log('se elimino correctamente');
      window.location.reload();
    }, err => {
      console.log(err, 'no se pudo eliminar');
  })

}}

import { Component } from '@angular/core';
import { PedidoService } from '../../services/pedido.service'; // se importa el servicio // 
import { Router } from '@angular/router'; // se importa Router // 
import { Pedido } from '../../model/pedido.model'; // se importa el modelo de pedido //
import { CommonModule } from '@angular/common'; // se importa el commonModule para el *ngFor //


@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule],
  providers:[PedidoService],
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss'
})
export class IndexComponent {
  listaPedidos: Pedido[] = [];   //creamos una variable lista que va a ser del tipo pedido que va a ser un arreglo vacio, donde almacenaremos los datos //
  token: string | null = null; // creamos el token que va a ser de tipo cadena y nulo //
  role: string | null = null; // creamos el role que va a ser de tipo cadena y nulo //

  constructor(private pedidoService: PedidoService, private router: Router) {

  }
  
  ngOnInit(): void {
   
    if (this.token == null) {
      this.token = localStorage.getItem('token'); // recuperamos el token //  
      this.role = localStorage.getItem('role'); // recuperamos el rol //  

    }
    if(!this.token) {
      this.router.navigate(['/home/body']); // si el token existe, nos movemos hacia el home/body //
    } else if (!this.role || this.role!='cliente'){ // si el rol es diferente de cliente nos redirige hacia el home/body //
      this.router.navigate(['/home/body']);

    } else {
      this.mostrarDatos(); // si no solicitamos la carga de del contenido //

    }
    
  }
  mostrarDatos(): void {
    this.pedidoService.getPedidos(this.token).subscribe(data=>{
      this.listaPedidos = data;
    }, err =>{
  console.log(err);
    });
  }
  eliminarPedido(id:any): void {
    this.pedidoService.deletePedido(this.token, id).subscribe(data=>{ // agregar //
      this.mostrarDatos();
    }, err => {
      console.log(err);
  })
  
}
verPedido(id:any): void {
  this.router.navigate(['/pedido/ver', id]);
}
}

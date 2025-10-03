import { Component } from '@angular/core';
import { PedidoService } from '../../services/pedido.service'; // se importa el servicio // 
import { ActivatedRoute, Router } from '@angular/router'; // se importa Router // 
import { Pedido } from '../../model/pedido.model'; // se importa el modelo de pedido //
import { CommonModule } from '@angular/common'; // se importa el commonModule para el *ngFor //

@Component({
  selector: 'app-ver',
  standalone: true,
  imports: [CommonModule],
  providers:[PedidoService],
  templateUrl: './ver.component.html',
  styleUrl: './ver.component.scss'
})
export class VerComponent {
  pedido: Pedido | null = null
  id: string | null = null;
  token: string | null = null;
  role: string | null = null;
  finalizado: boolean | null = null;

  constructor(private pedidoService: PedidoService, private router: Router, private aRouter: ActivatedRoute) {
    this.id = this.aRouter.snapshot.paramMap.get('id');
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
    this.pedidoService.getPedido(this.token, this.id).subscribe(data=>{
      
      this.pedido = data;
      console.log(this.pedido?.finalizado);
    }, err =>{
  console.log(err);
    });
  }

  eliminar(id:any): void {
    this.pedidoService.deleteProductoFromPedido(this.token, this.id, id).subscribe(data=>{
      this.router.navigate(['/pedido/ver', this.id]);
      window.location.reload();
    }, err =>{
  console.log(err);
    });
  }


  finalizar(id: any): void {
    //console.log(this.token);
    this.pedidoService.finalizarPedido(this.token, id).subscribe(data=>{
      this.router.navigate(['/pedido/ver', this.id]);
      window.location.reload();
    }, err =>{
  console.log(err);
    });
  }
  
}

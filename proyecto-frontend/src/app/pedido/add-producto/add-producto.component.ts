import { Component } from '@angular/core';
import { PedidoService } from '../../services/pedido.service'; // se importa el servicio // 
import { ProductoService } from '../../services/producto.service'; // se importa el servicio de productos //
import { ActivatedRoute, Router } from '@angular/router'; // se importa Router // 
import { Pedido } from '../../model/pedido.model'; // se importa el modelo de pedido //
import { CommonModule } from '@angular/common'; // se importa el commonModule para el *ngFor //
import { Producto } from '../../model/producto.model';

@Component({
  selector: 'app-add-producto',
  standalone: true,
  imports: [CommonModule],
  providers:[PedidoService, ProductoService],
  templateUrl: './add-producto.component.html',
  styleUrl: './add-producto.component.scss'
})

export class AddProductoComponent {
  productos: Producto [] = [];
  id: string | null = null;
  token: string | null = null;
  role: string | null = null;

  constructor(private pedidoService: PedidoService, private router: Router, private aRouter: ActivatedRoute, private productoService: ProductoService) {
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
    this.pedidoService.getProductosDisponibles(this.token, this.id).subscribe(data=>{
      this.productos = data;
      console.log(this.productos);
    }, err =>{
  console.log(err);
    });
  }

  agregar(id:any): void {
    this.pedidoService.addPedidoToProducto(this.token, this.id, id).subscribe(data=>{
      this.router.navigate(['/pedido/ver', this.id]);
    }, err =>{
  console.log(err);
    });
  }


  restriccion(producto_id: any): void {
    // Creamos un objeto producto con el id y cualquier otro dato necesario
    const producto = { id: producto_id, estado: 'no disponible' };
  
    // Llamamos al servicio con el token y el objeto producto
    this.productoService.restriccionProducto(this.token, producto).subscribe(
      data => {
        // Aquí puedes manejar la respuesta exitosa
        console.log('Producto actualizado:', data);
      },
      err => {
        // Aquí puedes manejar el error
        console.log('Error al actualizar el producto:', err);
      }
    );
}}

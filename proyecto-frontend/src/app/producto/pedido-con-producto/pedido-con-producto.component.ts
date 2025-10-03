import { Component } from '@angular/core';
import { ProductoService } from '../../services/producto.service'; // se importa el servicio // 
import { Router } from '@angular/router'; // se importa Router // 
import { CommonModule } from '@angular/common'; // se importa el commonModule para el *ngFor //
import { PedidoToProducto } from '../../model/pedido-to-producto.model';
@Component({
  selector: 'app-pedido-con-producto',
  standalone: true,
  imports: [CommonModule],
  providers:[ProductoService],
  templateUrl: './pedido-con-producto.component.html',
  styleUrl: './pedido-con-producto.component.scss'
})
export class PedidoConProductoComponent {

  token: string | null = null; // creamos la variable de token //
  role: string | null = null; // creacion de la variable role //
  alquilador_id?:number;
  productos: any | null = null;// Lista para almacenar los productos obtenidos

  constructor(private router:Router, private productoService:ProductoService) {}

  ngOnInit(): void {
    if (this.token == null) {
      this.token = localStorage.getItem('token');
      console.log(this.token);
    }
    if(!this.token) {
      this.router.navigate(['/home/body']);
    } else {
      this.obtenerProductos(); // si no solicitamos la carga de del contenido //
    }
  }

  obtenerProductos(): void {
    this.productoService.pedidoAlquiladorProducto(this.token).subscribe(data=>{
    console.log('Datos recibidos:', data); 
    this.productos = data;
    console.log(this.productos);
    console.log(data);
    }, err => {
      console.log(err);
    })
  }

  /*gOnInit(): void {
      this.token = localStorage.getItem('token');
      console.log('Token obtenido:', this.token);
  
      this.alquilador_id = 1; // Cambia al ID real del alquilador autenticado.
      console.log('ID del alquilador:', this.alquilador_id);
  
      this.obtenerProductos();
  }
  
  obtenerProductos(): void {
      this.productoService.pedidoConProducto(this.token, this.alquilador_id).subscribe(
          data => {
              console.log('Datos recibidos del backend:', data); // Inspecciona los datos aquí //
              this.productos = data;
          },
          err => {
              console.error('Error al obtener productos:', err);
          }
      );
  }*/
  }
  
  

  




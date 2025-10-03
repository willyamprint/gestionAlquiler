import { Component } from '@angular/core';
import { ProductoService } from '../../services/producto.service'; // se importa el servicio // 
import { Router } from '@angular/router'; // se importa Router // 
import { Producto } from '../../model/producto.model'; // se importa el modelo de producto //
import { Alquilador } from '../../model/alquilador.model';
import { CommonModule } from '@angular/common'; // se importa el commonModule para el *ngFor //

@Component({
  selector: 'app-index',
  standalone: true,
  imports:[CommonModule], // se menciona el componente de commonModule //
  providers:[ ProductoService],       // se indica que se va a proveer un servicio con la creacion del providers //
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss'
})
export class IndexComponent {
  productos: Producto [] = [];
  token: string | null = null; // creamos la variable de token //
  role: string | null = null; // creacion de la variable role //
  lista: Producto[]=[];     //creamos una variable lista que va a ser del tipo producto que va a ser un arreglo vacio, donde almacenaremos los datos //
  Alquilador: any;
  //alquilador_id?:number;
  //productos: any | null = null;// Lista para almacenar los productos obtenidos


  constructor(private route:Router, private productoService:ProductoService) { //se crea un constructor, y se agregan sus componentes//

  }


  ngOnInit(): void { 
    if (this.token == null) {
      this.token = localStorage.getItem('token'); // recuperamos el token // 
      this.role = localStorage.getItem('role'); // recuperamos el token // 
    }
    if(!this.token) {
      this.route.navigate(['/home/body']); // si el token existe, nos movemos hacia el home/body //
    }         // se llama al servicio de msotrar los productos a traves del ngOnInit //
    this.productoService.getProductos(this.token).subscribe(
      data => {
        this.lista = data;  // cuando se obtienen los datos (productos), se almacenan en la lista que creamos anteriormente//
        console.log(data);
      },
      err => {
        console.log(err);
      }
    );
  }

  mostrarDatos(): void {
    this.productoService.getProductos(this.token).subscribe(data=>{
      this.lista = data;
    }, err =>{
  console.log(err);
    });
  }
  eliminarProducto(id:any): void {
    this.productoService.deleteProducto(this.token, id).subscribe(data=>{ // agregar //
      this.mostrarDatos();
    }, err => {
      console.log(err);
  })
  }

  cambiarEstado(producto_id: any): void {
    // Llamamos al servicio para cambiar el estado del producto a "disponible"
    this.productoService.cambiarEstadoProducto(this.token, producto_id).subscribe(
      data => {
        // Aquí podemos manejar la respuesta exitosa
        console.log('Producto marcado como disponible:', data);
        window.location.reload();
        // Actualiza la vista, por ejemplo, cambiando el estado en la UI
        this.productos = this.productos.map(p => p.id === producto_id ? { ...p, estado: 'disponible' } : p);
      },
      err => {
        // Aquí puedes manejar el error
        console.error('Error al cambiar el estado del producto:', err);
      }
    );
  }
  
}



 // el  ReactiveFormsModule guarda imformacion en el objeto //
import { Component } from '@angular/core';
import { FormsModule, FormBuilder, ReactiveFormsModule, FormGroup } from '@angular/forms'; // se importa para la creacion  de los formularios,  //
import { Router } from '@angular/router';                                      // se necesita importar la ruta //  
import { ProductoService } from '../../services/producto.service';             // se necesita importar el servicio//
import { Producto } from '../../model/producto.model';                         //se necesita importar el modelo de producto //

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule], // se mencionan las bibliotecas de los formularios anteriormente importadas, a excepcion de FormBuilder // 
  providers:[ProductoService], // se menciona el servicio con la creacion del providers //
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss'
})
export class CreateComponent {
  token: string | null = null; 
  productoForm : FormGroup; // creamos un formGroup, el cual usaremos en el create.component.html en el formulario //

  constructor(private router: Router, private fb:FormBuilder, private productoService:ProductoService) {
   // se llaman al constructor la librerias que se van a utilizar, aqui si se incluye el formBuilder // 
    this.productoForm = this.fb.group({  //aqui dentro definimos todos los parametros vacios, los cuales iran en la caja del formulario //
      nombre:'',
      marca:'',
      caracteristicas:'',
      precio:''
    });

  }

  ngOnInit(): void {
    if (this.token == null) {
      this.token = localStorage.getItem('token'); // recuperamos el token //  
    }
    if(!this.token) {
      this.router.navigate(['/home/body']); // si el token no existe, nos movemos hacia el home/body //
    } 
  }
  // agregamos el metodo ("agregarProducto") en el submit del formulario en el html donde definimos el evento // 
  agregarProducto(): void {   //definimos una funcion, y le definimos el tipo de retorno, donde no le regresamos ningun valor (void)//
// creamos un curso en la variable curso la cual lo enviaremos como argumento a addProducto, el cual llamaremos mas abajo //
    const producto : Producto = {    // definimos un valor constante, el objeto producto tiene unos atributos, los cuales se los asignamos  a partir del formulario, el cual requerimos el valor (value) //
      nombre : this.productoForm.get('nombre')?.value,
      marca : this.productoForm.get('marca')?.value,
      caracteristicas : this.productoForm.get('caracteristicas')?.value,
      precio : this.productoForm.get('precio')?.value
    }
    this.productoService.addProducto(this.token, producto).subscribe(data => { // llamamos al servicio de addProducto y enviamos el argumento y como respuesta obtenemos una data //  
    console.log(data);
      this.router.navigate(['/producto/index']);   // definimos un enrutamiento el cual nos desplace a producto index //
    }, err => {
      console.log(err) 
    }); // de no recibir la data, se generara un error, el cual se mostrara en la consola //
  }  

}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // se menciona en el imports //
import { PedidoService } from '../../services/pedido.service';
import { Pedido } from '../../model/pedido.model'; // se menciona en el providers //
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms'; // se menciona en el ReactiveFormsModule //
// importamos todos los campos anteriores //



@Component({
  selector: 'app-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  providers:[PedidoService],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss'
})
export class CreateComponent {
  token: string | null = null; // creamos el token de tipo cadena o nulo //
  pedidoForm : FormGroup   // creamos un formGroup, el cual usaremos en el create.component.html en el formulario //

  constructor(private router: Router, private pedidoService: PedidoService, private fb: FormBuilder) {
    this.pedidoForm = this.fb.group({
      fecha_entrega:'',
      fecha_devolucion:'',
      metodo_de_pago:'',
    });
  }
 
  ngOnInit(): void {
    if (this.token == null) {
      this.token = localStorage.getItem('token');
    }
    if(!this.token) {
      this.router.navigate(['/home/body']);
    } 
  }
  addPedido(): void {
    const pedido: Pedido = {
      fecha_entrega: this.pedidoForm.get('fecha_entrega')?.value,
      fecha_devolucion: this.pedidoForm.get('fecha_devolucion')?.value,
      metodo_de_pago: this.pedidoForm.get('metodo_de_pago')?.value,
    }
    this.pedidoService.addPedido(this.token, pedido).subscribe(data=> {
      this.router.navigate(['/home/body']);

    }, err => (console.log(err)));
  }
  
}

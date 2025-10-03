import { Component } from '@angular/core';
import { LoginService } from '../../services/login.service'; // importamos y lo mencionamos en el provider //
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'; // importamos para realizar el formulario de registrar //
import { Router } from '@angular/router'; // importamos el "Router para realizar una redireccion" //
import { Respuesta } from '../../model/respuesta.model'; // importamos la respuesta que vamos a trabajar //
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registrar',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  providers:[LoginService],
  templateUrl: './registrar.component.html',
  styleUrl: './registrar.component.scss'
})
export class RegistrarComponent {
  registroForm : FormGroup // declaramos la variable registroForm con el tipo adeacuado para realizar registro que vendria siendo formGroup // 

  respuesta : Respuesta | null = null; // definimos la respuesta, el toquen y el rol//
  token : string | null = null; 
  role : string | null = null; 

  constructor(private router: Router, private loginService: LoginService, private fb: FormBuilder){
    this.registroForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      name: ['', Validators.required],
      role_id: ['', Validators.required], // Role (Cliente o Alquilador)
      telefono: [''], // Campo obligatorio para ambos
      direccion: [''], // Solo requerido para clientes
    });
    
  }
  
  registro(): void {
    if (this.registroForm.invalid) {
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }
  
    const formData = this.registroForm.value;
  
    // Si el rol es Cliente (3), verificar que el campo "direccion" esté presente
    if (formData.role_id === '3' && !formData.direccion) {
      alert('El campo "dirección" es obligatorio para clientes.');
      return;
    }
  
    // Llamar al servicio para enviar los datos al backend
    this.loginService.registro(formData).subscribe({
      next: (response: any) => {
        this.token = response.token; // Guardar el token
        this.role = formData.role_id; // Guardar el rol
        this.respuesta = response; // Guardar la respuesta completa
  
        alert('¡Registro exitoso!');
        this.router.navigate(['/home/body']); // Redirigir a otra página
      },
      error: (error) => {
        alert('Error en el registro: ' + error.error.Error);
      },
    });
  }
  
  

}

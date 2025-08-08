import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CursoPipe } from '../../pipes/curso.pipe';

@Component({
  selector: 'app-registrar-user',
  standalone: true,
  imports: [ReactiveFormsModule, CursoPipe],
  templateUrl: './registrar-user.component.html',
  styleUrl: './registrar-user.component.css'
})
export class RegistrarUserComponent {
  constructor(private formB: FormBuilder) { }
  enviado: boolean = false;

  registroForm: FormGroup = this.formB.group({
    nombre: ['',Validators.required],
    apellido: ['', Validators.required],
    email: ['',  [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
    telefono: ['', Validators.required],
    curso: ['', Validators.required],
  });

  registrar= () => {
    if (this.registroForm.valid) {
      this.enviado = true;
      console.log( 'REGISTRO EXITOSO', this.registroForm.value);
      
      alert('Registro exitoso');
    } else {
      //muestra errores de validación markAllAsTouched
      this.registroForm.markAllAsTouched();
      console.log('Formulario inválido');
      alert('Por favor, completa todos los campos correctamente.');
    };
    }

}

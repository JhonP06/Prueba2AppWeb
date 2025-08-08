import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AutenticacionService } from '../../servicios/autenticacion.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  usuario:string = '';
  password:string = ''; 
  error: string = '';

  constructor(private autenticacionService: AutenticacionService, private router: Router) {}
  login=() => {
    const loginExitoso = this.autenticacionService.login(this.usuario, this.password);
    if (loginExitoso) {
    const redireccion= localStorage.getItem('redirectUrl') || '/cursos';
      localStorage.removeItem('redirectUrl');
      this.router.navigateByUrl(redireccion);
    }else{
      this.error= 'Usuario o contraseña incorrectos';
    }
  }

}

import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AutenticacionService } from '../../servicios/autenticacion.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(public autenticacion: AutenticacionService,
              private router: Router
   ) { }

  logout=()=> {
    this.autenticacion.inicioSesion();
    this.router.navigateByUrl('/')
  }
}

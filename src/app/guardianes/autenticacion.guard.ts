import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticacionService } from '../servicios/autenticacion.service';

export const autenticacionGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const autenticacionService = inject(AutenticacionService);
  if(autenticacionService.inicioSesion()) {
    return true;
  }else{
    localStorage.setItem('redirectUrl', state.url);
    return router.parseUrl('/login');
  }

  const loginExitoso = localStorage.getItem('usuario')
  if (loginExitoso) {
    return true;
  }else{
    return router.parseUrl('/');
  }
};

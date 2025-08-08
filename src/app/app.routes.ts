import { Routes } from '@angular/router';
import { ComponentesComponent } from './componentes/componentes.component';
import { LoginComponent } from './componentes/login/login.component';
import { CursosComponent } from './componentes/cursos/cursos.component';
import { CrearCursosComponent } from './componentes/crear-cursos/crear-cursos.component';
import { autenticacionGuard } from './guardianes/autenticacion.guard';
import { RegistrarUserComponent } from './componentes/registrar-user/registrar-user.component';

export const routes: Routes = [
    {
        path: '',component: ComponentesComponent
    },
    {
        path:'login', component: LoginComponent
    },
    {
        path:'cursos', component:CursosComponent, canActivate:[autenticacionGuard]
    },
    {
        path: 'crear-curso', component: CrearCursosComponent
    },
    {
        path: 'registro', component: RegistrarUserComponent
    },
];

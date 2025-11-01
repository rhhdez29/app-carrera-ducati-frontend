import { Routes } from '@angular/router';
import { LoginScreenComponent } from './screens/login-screen/login-screen.component';
import { RegistroUsuariosScreensComponent } from './screens/registro-usuarios-screens/registro-usuarios-screens.component';

export const routes: Routes = [

  {
    path: '',
    component: LoginScreenComponent,
    pathMatch: 'full'
  },

  {
    path: 'registro-usuarios',
    component: RegistroUsuariosScreensComponent
  }

];

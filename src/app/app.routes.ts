import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Perfil } from './components/perfil/perfil';
import { Subordinados } from './components/subordinados/subordinados';
import { LoginComponent } from './components/login/login';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'perfil', component: Perfil },
  { path: 'subordinados', component: Subordinados },
  { path: 'login', component: LoginComponent },
];

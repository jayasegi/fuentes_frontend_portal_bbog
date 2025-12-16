import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { CursosModuloComponent } from './pages/cursos/cursosmodulo.component';
import { UserCoursesComponent } from './pages/cursos/user-courses.component';
import { authGuard } from './guards/auth.guard';
import { roleUserGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: 'home',
    component: HomeComponent,
    canActivate: [authGuard, roleUserGuard] // PROTEGIDO
  },
  {
    path: 'user-courses',
    component: UserCoursesComponent,
    canActivate: [authGuard, roleUserGuard] // PROTEGIDO
  },
  {
    path: 'cursosmodulo',
    component: CursosModuloComponent,
    canActivate: [authGuard, roleUserGuard] // PROTEGIDO
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];

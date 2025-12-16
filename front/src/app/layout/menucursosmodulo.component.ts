import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-cursos-modulo',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule
  ],
  templateUrl: './menucursosmodulo.component.html',
  styleUrls: ['./menucursosmodulo.component.css']
})
export class MenuCursosModuloComponent {
  private router = inject(Router);
  isButtonVisible = true;
  constructor(private auth: AuthService) {}

  isLogged() {
    return this.auth.isLogged();
  }

  hasRole(role: string) {
    return this.auth.hasRole(role);
  }

  logout() {
    this.auth.logout();
    location.href = '/login';
  }
  
  cursosPorModulo () {
	  //location.href = '/cursosmodulo';
	  this.isButtonVisible = false;
	  this.router.navigate(['/cursosmodulo']);
  }

}

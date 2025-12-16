import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../services/auth.service';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
//import { BehaviorSubject } from 'rxjs'; //JPP 1

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule
  ],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  private router = inject(Router);
  //private loggedIn = new BehaviorSubject<boolean>(false);
  //isLoggedIn$ = this.loggedIn.asObservable();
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
	  //this.loggedIn.next(true);
	  this.router.navigate(['/user-courses']);
  }

}

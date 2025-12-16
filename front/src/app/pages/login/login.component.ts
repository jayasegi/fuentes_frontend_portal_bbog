import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../services/login.service';

import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private router = inject(Router);
  username = '';
  password = '';
  error = '';
  succes = '';

  constructor(private loginService: LoginService) {}

  login() {
    this.loginService.login({
      username: this.username,
      password: this.password
    }).subscribe({
      next: res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('username', this.username);
        //alert('Login exitoso');
		    this.succes = 'Login exitoso';
		    this.router.navigate(['/home']);
      },
      error: () => {
        this.error = 'Credenciales inválidas';
      }
    });
  }
}

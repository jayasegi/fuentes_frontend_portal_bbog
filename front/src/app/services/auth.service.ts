import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface JwtPayload {
  roles?: string[];
  role?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  
  getToken(): string | null {
	 if (this.isBrowser) {
		return localStorage.getItem('token');
	 }
	 return null;
  }

  isLogged(): boolean {
    return !!this.getToken();
  }

  getRoles(): string[] {
    const token = this.getToken();
    if (!token) return [];

    const payload = JSON.parse(atob(token.split('.')[1])) as JwtPayload;

    if (payload.roles) return payload.roles;
    if (payload.role) return [payload.role];

    return [];
  }

  hasRole(role: string): boolean {
    return this.getRoles().includes(role);
  }

  logout() {
	if (this.isBrowser) {
		localStorage.clear();
	}
	return null;
  }
}

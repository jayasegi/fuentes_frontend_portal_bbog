import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'; //JPP 1 BehaviorSubject

export interface LoginRequest {
	username: string;
	password: string;
}

export interface LoginResponse {
	token: string;
}

@Injectable({ providedIn: 'root' })
export class LoginService {
	//private loggedIn = new BehaviorSubject<boolean>(false);
	//isLoggedIn$ = this.loggedIn.asObservable();
	
	private apiUrl = 'http://localhost:8080/api/auth/login'; //'http://localhost:8080/api/auth/login';
	
	constructor(private http: HttpClient) {}
	
	login(data: LoginRequest): Observable<LoginResponse> {
		return this.http.post<LoginResponse>(this.apiUrl, data);
	}
	
	getToken(): string | null {
		return localStorage.getItem('token');
	}
}

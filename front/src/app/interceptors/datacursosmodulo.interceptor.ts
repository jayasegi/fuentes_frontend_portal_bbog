import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginService } from '../services/login.service';

@Injectable()
export class DataCursosModulosInterceptor implements HttpInterceptor {

	constructor(private loginService: LoginService) {}

   intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Get the token from a service or localStorage
    const authToken = this.loginService.getToken(); 

    // Clone the request and add the new header
    const authReq = request.clone({
      headers: request.headers.set('Authorization', `Bearer ${authToken}`)
    });

    // Pass the cloned request to the next handler
    return next.handle(authReq);
  }
}

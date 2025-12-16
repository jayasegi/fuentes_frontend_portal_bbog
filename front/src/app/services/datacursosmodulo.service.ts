import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RowData {
	id: number;
	username: string;
	role: string;
}
/*
export interface LoginRequest {
  username: string;
}

export interface LoginResponse {
	id: number;
	username: string;
	role: string
}
*/

@Injectable({providedIn: 'root'})
export class DataCursoModuloService {
  private apiUrl = 'http://localhost:8080/api/users/find';
	/*
    const httpOptions = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ${token}'
      }
    };
*/
  constructor(private http: HttpClient) { }

  /*
  getData() ObservableRowData[] {
    return this.http.getRowData[](this.apiUrl);
  }
  
  getData(body: LoginRequest): Observable<RowData[]> {
    return this.http.post<RowData[]>(this.apiUrl, body, httpOptions);
  }
  */
  
  getData(): Observable<RowData[]> {
    return this.http.get<RowData[]>(this.apiUrl);
  }
}

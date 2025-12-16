import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
//import { UserCourse } from '../model/user-course.model';
import { DataResponse } from '../model/data-response-model';
//import { LoginService } from '../services/login.service';


export interface DataRequest {
	username: string;
}

@Injectable({providedIn: 'root'})
export class UserCoursesService {
	private apiUrl = 'http://localhost:8080/api/user_courses/courses';
	//private token = this.getToken();
	/*
    private httpOptions = {
    	headers: new HttpHeaders({
        	'Content-Type': 'application/json',
        	'Authorization': `Bearer ${this.token}` // Use backticks for template literal
    	})
    };
	*/
	constructor(private http: HttpClient) {}
	
	getUserCourses(data: DataRequest): Observable<DataResponse[]> { //UserCourse LoginResponse
		const token = this.getToken();
		const header = new Headers();
		header.set('Content-Type', 'application/json');
		header.set('Authorization', 'Bearer ' + token);
		/*
		const httpOptions = {
			headers: new HttpHeaders(header)
		};
		*/
		const headers = new HttpHeaders(header);
		//headers.append('Authorization', 'Bearer ' + token);
		return this.http.post<DataResponse[]>(this.apiUrl, data, { headers: headers }); //UserCourse httpOptions
	}

	getToken(): string | null {
		return localStorage.getItem('token');
	}
	getUserName(): string | null {
		return localStorage.getItem('username');
	}
}


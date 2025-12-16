//app.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserCoursesService } from '../../services/user-courses.service';
import { DataResponse } from '../../model/data-response-model';

@Component({
	selector: 'app-root',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './user-courses.component.html',
	styleUrls: ['./user-courses.component.css']
})

// implements OnInit
export class UserCoursesComponent {
	dataResponse: DataResponse[] = [];
	//token = this.getToken() || '';
	username = this.getUserName() || '';
	/*
	httpOptions = {
		headers: {
			'Content-Type': 'application/json',
			'Authorization': 'Bearer ' + this.token
		}
	};
	*/
	constructor(private userCoursesService: UserCoursesService) {}

	ngOnInit(): void {
		this.userCoursesService.getUserCourses({
			username: this.username
		}).subscribe({
			next: data => this.dataResponse = data,
			error: err => console.error('Error cargando cursos', err)
		});
	}

	getUserName(): string | null {
		return localStorage.getItem('username');
	}

	getToken(): string | null {
		return localStorage.getItem('token');
	}
}

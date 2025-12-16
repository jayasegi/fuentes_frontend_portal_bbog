import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuCursosModuloComponent } from '../../layout/menucursosmodulo.component';
import { DataCursoModuloService, RowData } from '../../services/datacursosmodulo.service';
//import { colDefs } from 'ag-grid-community'; // 'ag-grid-community'; //'./cursosmodulo.component';

@Component({
	selector: 'app-cursosmodulo',
	standalone: true,
	imports: [CommonModule],
	templateUrl: './cursosmodulo.component.html'
})

//export class CursosModuloComponent {}

export class CursosModuloComponent implements OnInit {
  rowData: RowData[] = [];
  /*
  ColDefs: colDefs[] = [
    { field: 'make' },
    { field: 'model' },
    { field: 'price' }
  ];
  */
  constructor(private dataCursoModuloService: DataCursoModuloService) {}

  ngOnInit(): void {
    this.dataCursoModuloService.getData().subscribe(data => {
      // The API should return an array of objects
      this.rowData = data;
    });
  }
}

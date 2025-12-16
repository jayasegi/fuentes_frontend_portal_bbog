import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuComponent } from './layout/menu.component';
//import { MenuCursosModuloComponent } from './layout/menucursosmodulo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MenuComponent],
  templateUrl: 'app.html'
})
export class AppComponent {}

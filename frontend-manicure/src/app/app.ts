// Dependencias base de Angular y el componente local que mostraremos en la interfaz.
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ClienteComponent } from './cliente.component'; 

// Metadatos del componente raíz. Al ser "standalone", requiere importar 
// explícitamente ClienteComponent para poder usar su etiqueta en el HTML.
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ClienteComponent], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

// Clase del componente donde se definen las variables y lógica principal.
export class AppComponent {
  title = 'frontend-manicure';
}

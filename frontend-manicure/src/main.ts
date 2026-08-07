// Herramientas necesarias para arrancar la aplicación y cargar la configuración global
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; 

// Punto de entrada principal: inicializa Angular con el componente raíz (AppComponent) 
// y su configuración (appConfig). Si algo falla en el arranque, lo muestra en la consola.
bootstrapApplication(AppComponent, appConfig) 
  .catch((err) => console.error(err));

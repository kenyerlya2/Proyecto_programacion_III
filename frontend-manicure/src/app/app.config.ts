/**
 * Importaciones centrales del núcleo de Angular requeridas para estructurar 
 * la configuración base de la aplicación.
 */
import { ApplicationConfig } from '@angular/core';

/**
 * Dependencias de enrutamiento para gestionar la navegación del cliente (SPA).
 */
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

/**
 * Dependencia de cliente HTTP requerida para habilitar la comunicación 
 * asíncrona con servicios externos (APIs/Backend).
 */
import { provideHttpClient } from '@angular/common/http'; 

/**
 * Objeto de configuración global de la aplicación (appConfig).
 * Define la matriz de proveedores (providers) y servicios a nivel raíz que 
 * se inyectarán durante el proceso de arranque (bootstrap) del proyecto.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    // Inicializa el sistema de navegación global utilizando las rutas definidas en app.routes.ts
    provideRouter(routes),
    
    // Habilita el módulo HttpClient a nivel global, permitiendo que cualquier 
    // componente o servicio de la aplicación ejecute peticiones (GET, POST, etc.)
    provideHttpClient() 
  ]
};

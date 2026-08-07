import { TestBed } from '@angular/core/testing';
// 1. Corrección: Importamos AppComponent, que es el nombre real de tu clase
import { AppComponent } from './app'; 

// Bloque principal de pruebas unitarias para el componente raíz.
describe('AppComponent', () => {
  
  // Configura y compila el entorno de pruebas antes de ejecutar cada test.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent], // 2. Actualizado aquí
    }).compileComponents();
  });

  // Prueba 1: Verifica que el componente se instancie correctamente en memoria.
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent); // 3. Actualizado aquí
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // Prueba 2: Comprueba que la vista (HTML) renderice un h1 con el texto esperado.
  it('should render title', async () => {
    const fixture = TestBed.createComponent(AppComponent); // 4. Actualizado aquí
    await fixture.whenStable();
    
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, frontend-manicure');
  });
});

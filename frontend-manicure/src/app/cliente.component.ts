// Importaciones de Angular, Formularios Reactivos y dependencias locales
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { ClienteService } from './cliente.service';
import { Cliente } from './cliente.model';
import { CommonModule } from '@angular/common';

// Configuración del componente como independiente (Standalone)
@Component({
  selector: 'app-cliente',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './cliente.component.html'
})
export class ClienteComponent implements OnInit {
  // Variables para almacenar datos y gestionar el estado de la vista
  clientes: Cliente[] = [];
  listaServicios: any[] = [];
  clienteForm: FormGroup;
  editando = false;
  clienteIdActual: number | null = null;

  // Inyección de servicios y configuración inicial del formulario con validaciones
  constructor(private fb: FormBuilder, private clienteService: ClienteService) {
    this.clienteForm = this.fb.group({
      nombre: ['', Validators.required],
      telefono: ['', Validators.required],
      servicio: ['', Validators.required]
    });
  }
  
  // Se ejecuta al arrancar el componente: trae clientes y servicios iniciales
  ngOnInit(): void {
    this.cargarClientes();
    this.cargarServicios();
  }

  // Consulta la lista de clientes al backend y actualiza la tabla
  cargarClientes(): void {
    this.clienteService.getClientes().subscribe(data => {
      this.clientes = data;
    });
  }

  // Consulta la lista de servicios disponibles, con logs para revisar la conexión
  cargarServicios(): void {
    this.clienteService.getServicios().subscribe({
      next: (data) => {
        this.listaServicios = data;
        console.log('✅ Servicios recibidos del backend:', this.listaServicios);
      },
      error: (err) => {
        console.error('❌ Error al pedir los servicios:', err);
      }
    });
  }

  // Valida el formulario y decide si debe crear un cliente nuevo o actualizar uno existente
  guardarCliente(): void {
    if (this.clienteForm.valid) {
      const clienteData: Cliente = this.clienteForm.value;

      if (this.editando && this.clienteIdActual) {
        this.clienteService.updateCliente(this.clienteIdActual, clienteData).subscribe(() => {
          this.cargarClientes();
          this.resetForm();
        });
      } else {
        this.clienteService.createCliente(clienteData).subscribe(() => {
          this.cargarClientes();
          this.resetForm();
        });
      }
    }
  }

  // Pasa los datos del cliente seleccionado al formulario y activa el modo edición
  editarCliente(cliente: Cliente): void {
    this.editando = true;
    this.clienteIdActual = cliente.id!;
    this.clienteForm.patchValue({
      nombre: cliente.nombre,
      telefono: cliente.telefono,
      servicio: cliente.servicio
    });
  }

  // Pide confirmación al usuario antes de borrar el registro en el backend
  eliminarCliente(id: number): void {
    if (confirm('¿Estás seguro de eliminar el registro de este cliente?')) {
      this.clienteService.deleteCliente(id).subscribe(() => {
        this.cargarClientes();
      });
    }
  }

  // Vacia los campos del formulario y cancela el modo de edición
  resetForm(): void {
    this.clienteForm.reset();
    this.editando = false;
    this.clienteIdActual = null;
  }
}
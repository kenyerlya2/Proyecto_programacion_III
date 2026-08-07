// Define la estructura de datos que tendrá un cliente en la aplicación.
// El 'id' es opcional porque al registrar un cliente nuevo, la base de datos lo asigna automáticamente.
export interface Cliente {
  id?: number;
  nombre: string;
  telefono: string;
  servicio: string;
}
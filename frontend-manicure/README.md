Proyecto_Programacion/
│
├── backend_manicure/           # Lógica del servidor e interacción con BD
│   ├── .env                    # Variables de entorno (contraseñas, puertos)
│   ├── package.json            # Dependencias de Node.js (express, cors, pg)
│   └── server.js / index.js    # Archivo principal con las rutas CRUD (GET, POST, PUT, DELETE)
│
└── frontend-manicure/          # Interfaz visual desarrollada en Angular 22
    ├── package.json            # Dependencias del frontend
    └── src/
        ├── index.html          # Documento HTML principal
        ├── main.ts             # Punto de arranque de Angular
        └── app/                
            ├── app.component   # Componente raíz
            ├── app.config.ts   # Configuración global (Rutas, HttpClient)
            ├── cliente.model.ts    # Estructura de datos (Interface del cliente)
            ├── cliente.service.ts  # Servicio centralizado que hace peticiones al backend
            └── cliente.component   # Componente visual con el formulario y la tabla

Instrucciones de Instalación y Ejecución

Para correr este proyecto en un entorno local, necesitas tener instalado Node.js, Angular CLI y PostgreSQL.

Paso 1: Configurar la Base de Datos
Abre tu gestor de base de datos PostgreSQL (ej. pgAdmin).

Crea una base de datos llamada Proyecto_cliente_atendidos.

Ejecuta los scripts SQL necesarios para crear las tablas clientes_manicure y servicios.

Paso 2: Levantar el Backend
Abre una terminal y navega hasta la carpeta del servidor: cd backend_manicure

Instala las dependencias: npm install

Inicia el servidor: node index.js (o npm start si configuraste el script).

El servidor indicará en consola que está corriendo en http://localhost:3000

Paso 3: Levantar el Frontend
Abre una nueva terminal y navega hasta la carpeta del cliente: cd frontend-manicure

Instala las dependencias: npm install

Levanta el servidor de desarrollo de Angular: ng serve

Abre tu navegador y visita http://localhost:4200/ para ver la aplicación funcionando.

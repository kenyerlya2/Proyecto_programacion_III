// Cargo las variables de entorno por si luego quiero ocultar contraseñas
require('dotenv').config(); 

// Traigo Express para poder levantar el servidor y manejar mis rutas
const express = require('express'); 

// Cors es súper importante para que mi frontend en Angular me deje conectar sin problemas de seguridad
const cors = require('cors'); 

// Me traigo el Pool de pg para mantener la conexiones abierta con la base de datos
const { Pool } = require('pg'); 

// Inicializo mi aplicación
const app = express();

// --- MIS MIDDLEWARES ---

// Le digo a mi app que use CORS para aceptar peticiones desde afuera (como mi Angular)
app.use(cors()); 

// Con esto me aseguro de que mi servidor entienda los datos JSON que me van a mandar
app.use(express.json()); 

// --- MI BASE DE DATOS ---

// Configuro mi conexión a PostgreSQL. 
// Ojo: Estos son los datos de mi máquina local para el proyecto.
// (Nota mental: para correrlo desde otro local debo  cambiar la contraseña antes correrlo)
const pool = new Pool({
  user: 'postgres',         // Mi súper usuario
  host: 'localhost',        // Está corriendo en mi propia máquina
  database: 'Proyecto_cliente_atendidos',  // La base de datos de nuestro proyecto
  password: 'Cora121.',     // Mi contraseña local
  port: 5432,               // El puerto estándar por donde escucha Postgres
});

// --- MIS RUTAS CRUD ---

// 1. LEER (GET): Aquí me traigo a todos mis clientes
app.get('/clientes', async (req, res) => {
  try {
    // Le pido a la base de datos todos los registros y los ordeno por ID
    const result = await pool.query('SELECT * FROM clientes_manicure ORDER BY id ASC');
    // Se los mando de vuelta a Angular en formato JSON
    res.json(result.rows);
  } catch (error) {
    // Si algo explota, lo imprimo en consola para depurar y le aviso al frontend
    console.error('Ups, falló el GET de clientes:', error);
    res.status(500).json({ error: 'Error al obtener los clientes' });
  }
});

// Ruta extra para obtener la lista de servicios disponibles
app.get('/servicios', async (req, res) => {
  try {
    // Me traigo el catálogo completo de servicios
    const result = await pool.query('SELECT * FROM servicios');
    res.json(result.rows);
  } catch (err) {
    console.error('Ups, falló el GET de servicios:', err.message);
    res.status(500).send('Error al obtener los servicios');
  }
});

// 2. CREAR (POST): Aquí registro a un cliente nuevo
app.post('/clientes', async (req, res) => {
  try {
    // Saco los datos que me manda Angular desde el cuerpo de la petición
    const { nombre, telefono, servicio } = req.body;
    
    // Hago el INSERT usando $1, $2, $3 por seguridad (así evito inyecciones SQL)
    // El "RETURNING *" lo uso para que Postgres me devuelva de una vez el registro recién creado
    const result = await pool.query(
      'INSERT INTO clientes_manicure (nombre, telefono, servicio) VALUES ($1, $2, $3) RETURNING *',
      [nombre, telefono, servicio]
    );
    
    // Devuelvo el cliente nuevecito para que el frontend lo pueda mostrar
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error guardando al cliente:', error);
    res.status(500).json({ error: 'Error al registrar el cliente' });
  }
});

// 3. ACTUALIZAR (PUT): Si me equivoqué en algo, lo corrijo por aquí
app.put('/clientes/:id', async (req, res) => {
  try {
    // Agarro el ID directamente de la URL
    const { id } = req.params;
    // Y tomo los datos corregidos desde el cuerpo de la petición
    const { nombre, telefono, servicio } = req.body;
    
    // Le digo a la BD que actualice únicamente el registro que coincida con este ID
    const result = await pool.query(
      'UPDATE clientes_manicure SET nombre = $1, telefono = $2, servicio = $3 WHERE id = $4 RETURNING *',
      [nombre, telefono, servicio, id]
    );
    
    // Devuelvo el cliente ya actualizado
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando al cliente:', error);
    res.status(500).json({ error: 'Error al actualizar el cliente' });
  }
});

// 4. ELIMINAR (DELETE): Para borrar un registro definitivamente
app.delete('/clientes/:id', async (req, res) => {
  try {
    // Saco el ID de la URL
    const { id } = req.params;
    
    // Lanzo el DELETE a la base de datos
    await pool.query('DELETE FROM clientes_manicure WHERE id = $1', [id]);
    
    // Le mando un mensajito de éxito a Angular para que sepa que todo salió bien
    res.json({ message: 'Cliente eliminado correctamente' });
  } catch (error) {
    console.error('Error borrando al cliente:', error);
    res.status(500).json({ error: 'Error al eliminar el cliente' });
  }
});

// --- ENCENDER EL SERVIDOR ---

// Defino en qué puerto va a vivir mi servidor localmente
const PORT = 3000;
app.listen(PORT, () => {
  // Dejo este mensaje bonito para saber de inmediato que todo arrancó bien cuando mire la terminal
  console.log(`✅ Servidor backend corriendo exitosamente en http://localhost:${PORT}`);
});
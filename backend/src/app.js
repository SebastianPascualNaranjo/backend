import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Importar rutas
import authRutas from './routes/auth.routes.js';
import empleadoRutas from './routes/empleado.routes.js';
import perfilRutas from './routes/perfil.routes.js';
import horarioRutas from './routes/horario.routes.js';
import asistenciaRutas from './routes/asistencia.routes.js';
import incidenciaRutas from './routes/incidencia.routes.js';
import estadoRutas from './routes/estado.routes.js';
import noticiaRutas from './routes/noticia.routes.js';
import publicacionRutas from './routes/publicacion.routes.js';
import contenidoRutas from './routes/contenido.routes.js';
import contactoRutas from './routes/contacto.routes.js';
import imagenRutas from './routes/imagen.routes.js';
import reporteRutas from './routes/reporte.routes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// ==========================================
// Middlewares Globales
// ==========================================

// CORS — permitir orígenes del frontend
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parsear JSON en el body de las peticiones
app.use(express.json({ limit: '10mb' }));

// Parsear datos URL-encoded (formularios)
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Servir archivos estáticos de uploads (fotos de perfil)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// ==========================================
// Rutas de la API
// ==========================================

// Autenticación
app.use('/api/auth', authRutas);

// Empleados
app.use('/api/empleados', empleadoRutas);

// Perfil de Empleado (rutas propias del empleado autenticado)
app.use('/api/perfil', perfilRutas);

// Horarios
app.use('/api/horarios', horarioRutas);

// Asistencia
app.use('/api/asistencia', asistenciaRutas);

// Incidencias
app.use('/api/incidencias', incidenciaRutas);

// Estado (Puntualidad)
app.use('/api/estado', estadoRutas);

// Noticias
app.use('/api/noticias', noticiaRutas);

// Publicaciones
app.use('/api/publicaciones', publicacionRutas);

// Contenido (páginas + archivos)
app.use('/api/contenido', contenidoRutas);

// Contacto
app.use('/api/contacto', contactoRutas);

// Imágenes
app.use('/api/imagenes', imagenRutas);

// Reportes
app.use('/api/reportes', reporteRutas);

// ==========================================
// Ruta raíz (health check)
// ==========================================
app.get('/', (req, res) => {
  res.json({
    message: 'API del Sistema de Registro de Asistencia UTHH — v1.0.0',
    status: 'active',
    endpoints: {
      auth: '/api/auth',
      empleados: '/api/empleados',
      perfil: '/api/perfil',
      horarios: '/api/horarios',
      asistencia: '/api/asistencia',
      incidencias: '/api/incidencias',
      estado: '/api/estado',
      noticias: '/api/noticias',
      publicaciones: '/api/publicaciones',
      contenido: '/api/contenido',
      contacto: '/api/contacto',
      imagenes: '/api/imagenes',
      reportes: '/api/reportes'
    }
  });
});

// ==========================================
// Manejo de errores global
// ==========================================
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Ruta 404
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

// ==========================================
// Iniciar servidor
// ==========================================
app.listen(port, () => {
  console.log(`✅ API UTHH funcionando en puerto ${port}`);
  console.log(`🚀 http://localhost:${port}`);
});

export default app;

import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import * as perfilCtrl from '../controllers/perfil.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuración de multer para fotos de perfil
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads/fotos'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `perfil_${req.usuario.usuario}_${Date.now()}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB máx
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const extOk = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimeOk = allowed.test(file.mimetype.split('/')[1]);
    if (extOk && mimeOk) return cb(null, true);
    cb(new Error('Solo se permiten imágenes (jpg, png, gif, webp)'));
  }
});

const router = Router();

// Todas las rutas requieren autenticación
router.use(verificarToken);

// GET /api/perfil — Perfil completo del empleado autenticado
router.get('/', perfilCtrl.getMiPerfil);

// GET /api/perfil/asistencias — Asistencias propias
router.get('/asistencias', perfilCtrl.getMisAsistencias);

// GET /api/perfil/incidencias — Incidencias propias
router.get('/incidencias', perfilCtrl.getMisIncidencias);

// PUT /api/perfil/password — Cambiar contraseña
router.put('/password', perfilCtrl.cambiarPassword);

// POST /api/perfil/foto — Subir/actualizar foto de perfil
router.post('/foto', upload.single('foto'), perfilCtrl.subirFoto);

export default router;

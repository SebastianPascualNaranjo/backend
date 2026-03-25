import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import * as empleadoCtrl from '../controllers/empleado.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuración de multer para fotos de empleados
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads/fotos'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `emp_${Date.now()}_${Math.round(Math.random() * 1000)}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const extOk = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimeOk = allowed.test(file.mimetype.split('/')[1]);
    if (extOk && mimeOk) return cb(null, true);
    cb(new Error('Solo se permiten imágenes (jpg, png, gif, webp)'));
  }
});

const router = Router();

// GET /api/empleados — Listar todos los empleados
router.get('/', verificarToken, empleadoCtrl.getEmpleados);

// GET /api/empleados/buscar?q=texto — Buscar empleados
router.get('/buscar', verificarToken, empleadoCtrl.searchEmpleados);

// GET /api/empleados/:id — Obtener empleado por NUM-TRABAJADOR
router.get('/:id', verificarToken, empleadoCtrl.getEmpleadoByNumTrabajador);

// POST /api/empleados — Crear empleado + horario (con foto opcional)
router.post('/', verificarToken, upload.single('foto'), empleadoCtrl.createEmpleado);

// PUT /api/empleados/:id — Actualizar empleado
router.put('/:id', verificarToken, empleadoCtrl.updateEmpleado);

// DELETE /api/empleados/:id — Eliminar empleado
router.delete('/:id', verificarToken, empleadoCtrl.deleteEmpleado);

export default router;

import { Router } from 'express';
import * as asistenciaCtrl from '../controllers/asistencia.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// GET /api/asistencia — Listar asistencias (con filtros opcionales)
router.get('/', verificarToken, asistenciaCtrl.getAsistencias);

// POST /api/asistencia — Registrar entrada/salida
router.post('/', verificarToken, asistenciaCtrl.registrarAsistencia);

// PUT /api/asistencia/:id — Actualizar registro (ej: agregar salida)
router.put('/:id', verificarToken, asistenciaCtrl.updateAsistencia);

export default router;

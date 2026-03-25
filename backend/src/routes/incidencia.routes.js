import { Router } from 'express';
import * as incidenciaCtrl from '../controllers/incidencia.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// GET /api/incidencias — Listar incidencias
router.get('/', verificarToken, incidenciaCtrl.getIncidencias);

// POST /api/incidencias — Crear incidencia
router.post('/', verificarToken, incidenciaCtrl.createIncidencia);

// DELETE /api/incidencias/:id — Eliminar incidencia
router.delete('/:id', verificarToken, incidenciaCtrl.deleteIncidencia);

export default router;

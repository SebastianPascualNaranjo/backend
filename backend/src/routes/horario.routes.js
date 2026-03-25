import { Router } from 'express';
import * as horarioCtrl from '../controllers/horario.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// GET /api/horarios/:numTrabajador — Obtener horario de un empleado
router.get('/:numTrabajador', verificarToken, horarioCtrl.getHorario);

// POST /api/horarios — Crear horario
router.post('/', verificarToken, horarioCtrl.createHorario);

// PUT /api/horarios/:id — Actualizar horario
router.put('/:id', verificarToken, horarioCtrl.updateHorario);

export default router;

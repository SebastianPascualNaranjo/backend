import { Router } from 'express';
import * as estadoCtrl from '../controllers/estado.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// GET /api/estado/:numTrabajador — Estados de puntualidad de un empleado
router.get('/:numTrabajador', verificarToken, estadoCtrl.getEstados);

// POST /api/estado — Crear registro de estado
router.post('/', verificarToken, estadoCtrl.createEstado);

export default router;

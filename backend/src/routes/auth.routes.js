import { Router } from 'express';
import * as authCtrl from '../controllers/auth.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// POST /api/auth/login — Login unificado
router.post('/login', authCtrl.login);

// GET /api/auth/profile — Perfil del usuario autenticado
router.get('/profile', verificarToken, authCtrl.getProfile);

export default router;

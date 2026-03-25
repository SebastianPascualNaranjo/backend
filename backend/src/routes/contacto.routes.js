import { Router } from 'express';
import * as contactoCtrl from '../controllers/contacto.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// POST /api/contacto — Enviar mensaje de contacto (público)
router.post('/', contactoCtrl.createContacto);

// GET /api/contacto — Listar mensajes (protegido)
router.get('/', verificarToken, contactoCtrl.getContactos);

// DELETE /api/contacto/:id — Eliminar mensaje (protegido)
router.delete('/:id', verificarToken, contactoCtrl.deleteContacto);

export default router;

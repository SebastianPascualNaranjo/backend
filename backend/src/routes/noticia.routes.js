import { Router } from 'express';
import * as noticiaCtrl from '../controllers/noticia.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// GET /api/noticias — Listar noticias (público)
router.get('/', noticiaCtrl.getNoticias);

// GET /api/noticias/:id — Obtener noticia por ID (público)
router.get('/:id', noticiaCtrl.getNoticiaById);

// POST /api/noticias — Crear noticia (protegido)
router.post('/', verificarToken, noticiaCtrl.createNoticia);

// PUT /api/noticias/:id — Actualizar noticia (protegido)
router.put('/:id', verificarToken, noticiaCtrl.updateNoticia);

// DELETE /api/noticias/:id — Eliminar noticia (protegido)
router.delete('/:id', verificarToken, noticiaCtrl.deleteNoticia);

export default router;

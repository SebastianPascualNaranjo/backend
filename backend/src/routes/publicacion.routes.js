import { Router } from 'express';
import multer from 'multer';
import * as publicacionCtrl from '../controllers/publicacion.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } }); // Max 10MB

const router = Router();

// GET /api/publicaciones — Listar publicaciones (público)
router.get('/', publicacionCtrl.getPublicaciones);

// GET /api/publicaciones/:id/imagen — Obtener imagen de publicación (público)
router.get('/:id/imagen', publicacionCtrl.getPublicacionImagen);

// POST /api/publicaciones — Crear publicación con imagen (protegido)
router.post('/', verificarToken, upload.single('imagen'), publicacionCtrl.createPublicacion);

// PUT /api/publicaciones/:id — Actualizar publicación (protegido)
router.put('/:id', verificarToken, upload.single('imagen'), publicacionCtrl.updatePublicacion);

// DELETE /api/publicaciones/:id — Eliminar publicación (protegido)
router.delete('/:id', verificarToken, publicacionCtrl.deletePublicacion);

export default router;

import { Router } from 'express';
import multer from 'multer';
import * as imagenCtrl from '../controllers/imagen.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

const router = Router();

// GET /api/imagenes — Imágenes activas (público)
router.get('/', imagenCtrl.getImagenesActivas);

// GET /api/imagenes/todas — Todas las imágenes (admin)
router.get('/todas', verificarToken, imagenCtrl.getAllImagenes);

// GET /api/imagenes/:id — Servir imagen como binario
router.get('/:id', imagenCtrl.getImagenById);

// POST /api/imagenes — Subir imagen (protegido)
router.post('/', verificarToken, upload.single('imagen'), imagenCtrl.createImagen);

// PUT /api/imagenes/:id/toggle — Activar/desactivar (protegido)
router.put('/:id/toggle', verificarToken, imagenCtrl.toggleImagen);

// DELETE /api/imagenes/:id — Eliminar imagen (protegido)
router.delete('/:id', verificarToken, imagenCtrl.deleteImagen);

export default router;

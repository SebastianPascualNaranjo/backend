import { Router } from 'express';
import * as contenidoCtrl from '../controllers/contenido.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// ==========================================
// Contenido de Páginas (/api/contenido-paginas)
// ==========================================

// GET /api/contenido-paginas — Listar todas las páginas
router.get('/paginas', contenidoCtrl.getAllContenidoPaginas);

// GET /api/contenido-paginas/:pagina — Obtener contenido de página (público)
router.get('/paginas/:pagina', contenidoCtrl.getContenidoPagina);

// PUT /api/contenido-paginas/:id — Actualizar contenido de página (protegido)
router.put('/paginas/:id', verificarToken, contenidoCtrl.updateContenidoPagina);

// ==========================================
// Archivos por sección (/api/contenido)
// ==========================================

// GET /api/contenido/archivos — Listar todos los archivos
router.get('/archivos', contenidoCtrl.getAllContenido);

// GET /api/contenido/archivos/:seccion — Obtener archivos por sección
router.get('/archivos/:seccion', contenidoCtrl.getContenidoBySeccion);

// POST /api/contenido/archivos — Crear contenido/archivo (protegido)
router.post('/archivos', verificarToken, contenidoCtrl.createContenido);

// DELETE /api/contenido/archivos/:id — Eliminar contenido/archivo (protegido)
router.delete('/archivos/:id', verificarToken, contenidoCtrl.deleteContenido);

export default router;

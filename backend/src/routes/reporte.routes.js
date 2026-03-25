import { Router } from 'express';
import * as reporteCtrl from '../controllers/reporte.controller.js';
import verificarToken from '../middleware/auth.middleware.js';

const router = Router();

// GET /api/reportes/individual?numTrabajador=X&fechaInicio=Y&fechaFin=Z
router.get('/individual', verificarToken, reporteCtrl.getReporteIndividual);

// GET /api/reportes/general?fechaInicio=Y&fechaFin=Z
router.get('/general', verificarToken, reporteCtrl.getReporteGeneral);

// GET /api/reportes/auditoria/bajas — Registros de auditoría de eliminaciones
router.get('/auditoria/bajas', verificarToken, reporteCtrl.getAuditoriaBajas);

// GET /api/reportes/auditoria/cambios — Registros de auditoría de cambios
router.get('/auditoria/cambios', verificarToken, reporteCtrl.getAuditoriaCambios);

export default router;

import * as reporteModel from '../models/reporte.model.js';

/**
 * Genera un reporte individual de un empleado.
 * Query params: numTrabajador, fechaInicio, fechaFin
 */
export const getReporteIndividual = async (req, res) => {
  try {
    const { numTrabajador, fechaInicio, fechaFin } = req.query;

    if (!numTrabajador || !fechaInicio || !fechaFin) {
      return res.status(400).json({
        message: 'Parámetros requeridos: numTrabajador, fechaInicio, fechaFin'
      });
    }

    const reporte = await reporteModel.getReporteIndividual(numTrabajador, fechaInicio, fechaFin);

    if (!reporte.empleado) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }

    res.json(reporte);
  } catch (error) {
    console.error('Error al generar reporte individual:', error);
    res.status(500).json({ error: 'Error al generar reporte' });
  }
};

/**
 * Genera un reporte general de todos los empleados.
 * Query params: fechaInicio, fechaFin
 */
export const getReporteGeneral = async (req, res) => {
  try {
    const { fechaInicio, fechaFin } = req.query;

    if (!fechaInicio || !fechaFin) {
      return res.status(400).json({
        message: 'Parámetros requeridos: fechaInicio, fechaFin'
      });
    }

    const reporte = await reporteModel.getReporteGeneral(fechaInicio, fechaFin);
    res.json(reporte);
  } catch (error) {
    console.error('Error al generar reporte general:', error);
    res.status(500).json({ error: 'Error al generar reporte' });
  }
};

/**
 * Obtiene registros de auditoría de bajas.
 */
export const getAuditoriaBajas = async (req, res) => {
  try {
    const registros = await reporteModel.getAuditoriaBajas();
    res.json(registros);
  } catch (error) {
    console.error('Error al obtener auditoría de bajas:', error);
    res.status(500).json({ error: 'Error al obtener auditoría' });
  }
};

/**
 * Obtiene registros de auditoría de cambios.
 */
export const getAuditoriaCambios = async (req, res) => {
  try {
    const registros = await reporteModel.getAuditoriaCambios();
    res.json(registros);
  } catch (error) {
    console.error('Error al obtener auditoría de cambios:', error);
    res.status(500).json({ error: 'Error al obtener auditoría' });
  }
};

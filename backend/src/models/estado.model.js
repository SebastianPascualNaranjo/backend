import db from '../config/DB.js';

/**
 * Obtiene los estados de puntualidad de un empleado.
 */
export const getEstadoByNumTrabajador = async (numTrabajador) => {
  const [rows] = await db.query(
    'SELECT `ID-ESTADO`, `NUM-TRABAJADOR`, `FECHA`, `ESTATUS` FROM `estado` WHERE `NUM-TRABAJADOR` = ? ORDER BY `FECHA` DESC',
    [numTrabajador]
  );
  return rows;
};

/**
 * Crea un nuevo registro de estado.
 */
export const createEstado = async (data) => {
  const { numTrabajador, fecha, estatus } = data;
  const [result] = await db.query(
    'INSERT INTO `estado` (`NUM-TRABAJADOR`, `FECHA`, `ESTATUS`) VALUES (?, ?, ?)',
    [numTrabajador, fecha, estatus]
  );
  return result.insertId;
};

/**
 * Obtiene estados por rango de fechas y empleado.
 */
export const getEstadoByEmpleadoYFechas = async (numTrabajador, fechaInicio, fechaFin) => {
  const [rows] = await db.query(
    'SELECT `ID-ESTADO`, `NUM-TRABAJADOR`, `FECHA`, `ESTATUS` FROM `estado` WHERE `NUM-TRABAJADOR` = ? AND `FECHA` BETWEEN ? AND ? ORDER BY `FECHA` DESC',
    [numTrabajador, fechaInicio, fechaFin]
  );
  return rows;
};

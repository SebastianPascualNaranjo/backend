import db from '../config/DB.js';

/**
 * Obtiene todos los registros de asistencia.
 */
export const getAllAsistencia = async () => {
  const [rows] = await db.query(
    'SELECT a.`ID-ASISTENCIA`, a.`NUM-TRABAJADOR`, a.`ID-HORARIO`, a.`FECHA`, a.`ENTRADA`, a.`SALIDA`, a.`ID-INCIDENCIA`, e.`NOMBRE`, e.`A-PATERNO`, e.`A-MATERNO` FROM `asistencia` a LEFT JOIN `empleado` e ON a.`NUM-TRABAJADOR` = e.`NUM-TRABAJADOR` ORDER BY a.`FECHA` DESC'
  );
  return rows;
};

/**
 * Obtiene asistencia por NUM-TRABAJADOR.
 */
export const getAsistenciaByNumTrabajador = async (numTrabajador) => {
  const [rows] = await db.query(
    'SELECT `ID-ASISTENCIA`, `NUM-TRABAJADOR`, `ID-HORARIO`, `FECHA`, `ENTRADA`, `SALIDA`, `ID-INCIDENCIA` FROM `asistencia` WHERE `NUM-TRABAJADOR` = ? ORDER BY `FECHA` DESC',
    [numTrabajador]
  );
  return rows;
};

/**
 * Obtiene asistencia por rango de fechas.
 */
export const getAsistenciaByFechas = async (fechaInicio, fechaFin) => {
  const [rows] = await db.query(
    'SELECT a.`ID-ASISTENCIA`, a.`NUM-TRABAJADOR`, a.`FECHA`, a.`ENTRADA`, a.`SALIDA`, a.`ID-INCIDENCIA`, e.`NOMBRE`, e.`A-PATERNO`, e.`A-MATERNO`, e.`PUESTO`, e.`DEPARTAMENTO` FROM `asistencia` a LEFT JOIN `empleado` e ON a.`NUM-TRABAJADOR` = e.`NUM-TRABAJADOR` WHERE a.`FECHA` BETWEEN ? AND ? ORDER BY a.`FECHA` DESC',
    [fechaInicio, fechaFin]
  );
  return rows;
};

/**
 * Obtiene asistencia por empleado y rango de fechas.
 */
export const getAsistenciaByEmpleadoYFechas = async (numTrabajador, fechaInicio, fechaFin) => {
  const [rows] = await db.query(
    'SELECT a.`ID-ASISTENCIA`, a.`NUM-TRABAJADOR`, a.`FECHA`, a.`ENTRADA`, a.`SALIDA`, a.`ID-INCIDENCIA`, e.`NOMBRE`, e.`A-PATERNO`, e.`A-MATERNO`, e.`PUESTO`, e.`DEPARTAMENTO` FROM `asistencia` a LEFT JOIN `empleado` e ON a.`NUM-TRABAJADOR` = e.`NUM-TRABAJADOR` WHERE a.`NUM-TRABAJADOR` = ? AND a.`FECHA` BETWEEN ? AND ? ORDER BY a.`FECHA` DESC',
    [numTrabajador, fechaInicio, fechaFin]
  );
  return rows;
};

/**
 * Registra una nueva asistencia (entrada/salida).
 */
export const createAsistencia = async (data) => {
  const { numTrabajador, idHorario, fecha, entrada, salida, idIncidencia } = data;
  const [result] = await db.query(
    'INSERT INTO `asistencia` (`NUM-TRABAJADOR`, `ID-HORARIO`, `FECHA`, `ENTRADA`, `SALIDA`, `ID-INCIDENCIA`) VALUES (?, ?, ?, ?, ?, ?)',
    [numTrabajador, idHorario, fecha, entrada, salida || null, idIncidencia || null]
  );
  return result.insertId;
};

/**
 * Actualiza un registro de asistencia (ej: registrar salida).
 */
export const updateAsistencia = async (idAsistencia, data) => {
  const { salida, idIncidencia } = data;
  const [result] = await db.query(
    'UPDATE `asistencia` SET `SALIDA` = ?, `ID-INCIDENCIA` = ? WHERE `ID-ASISTENCIA` = ?',
    [salida, idIncidencia || null, idAsistencia]
  );
  return result.affectedRows;
};

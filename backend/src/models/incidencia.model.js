import db from '../config/DB.js';

/**
 * Obtiene todas las incidencias.
 */
export const getAllIncidencias = async () => {
  const [rows] = await db.query(
    'SELECT i.`ID-INCIDENCIA`, i.`NUM-TRABAJADOR`, i.`CURP`, i.`FECHA`, i.`DESCRIPCION`, e.`NOMBRE`, e.`A-PATERNO`, e.`A-MATERNO` FROM `incidencias` i LEFT JOIN `empleado` e ON i.`NUM-TRABAJADOR` = e.`NUM-TRABAJADOR` ORDER BY i.`FECHA` DESC'
  );
  return rows;
};

/**
 * Obtiene incidencias por NUM-TRABAJADOR.
 */
export const getIncidenciasByNumTrabajador = async (numTrabajador) => {
  const [rows] = await db.query(
    'SELECT `ID-INCIDENCIA`, `NUM-TRABAJADOR`, `CURP`, `FECHA`, `DESCRIPCION` FROM `incidencias` WHERE `NUM-TRABAJADOR` = ? ORDER BY `FECHA` DESC',
    [numTrabajador]
  );
  return rows;
};

/**
 * Crea una nueva incidencia.
 */
export const createIncidencia = async (data) => {
  const { numTrabajador, curp, fecha, descripcion } = data;
  const [result] = await db.query(
    'INSERT INTO `incidencias` (`NUM-TRABAJADOR`, `CURP`, `FECHA`, `DESCRIPCION`) VALUES (?, ?, ?, ?)',
    [numTrabajador, curp, fecha, descripcion]
  );
  return result.insertId;
};

/**
 * Elimina una incidencia por ID.
 */
export const deleteIncidencia = async (idIncidencia) => {
  const [result] = await db.query(
    'DELETE FROM `incidencias` WHERE `ID-INCIDENCIA` = ?',
    [idIncidencia]
  );
  return result.affectedRows;
};

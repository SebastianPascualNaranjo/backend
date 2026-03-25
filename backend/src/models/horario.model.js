import db from '../config/DB.js';

/**
 * Obtiene el horario de un empleado por NUM-TRABAJADOR.
 */
export const getHorarioByNumTrabajador = async (numTrabajador) => {
  const [rows] = await db.query(
    'SELECT `ID-HORARIO`, `NUM-TRABAJADOR`, `TURNO`, `LUNES-am`, `MARTES-am`, `MIÉRCOLES-am`, `JUEVES-am`, `VIERNES-am`, `LUNES-pm`, `MARTES-pm`, `MIÉRCOLES-pm`, `JUEVES-pm`, `VIERNES-pm` FROM `horario` WHERE `NUM-TRABAJADOR` = ?',
    [numTrabajador]
  );
  return rows[0] || null;
};

/**
 * Crea un nuevo horario.
 */
export const createHorario = async (data) => {
  const {
    numTrabajador, turno,
    lunesAm, martesAm, miercolesAm, juevesAm, viernesAm,
    lunesPm, martesPm, miercolesPm, juevesPm, viernesPm
  } = data;
  const [result] = await db.query(
    'INSERT INTO `horario` (`NUM-TRABAJADOR`, `TURNO`, `LUNES-am`, `MARTES-am`, `MIÉRCOLES-am`, `JUEVES-am`, `VIERNES-am`, `LUNES-pm`, `MARTES-pm`, `MIÉRCOLES-pm`, `JUEVES-pm`, `VIERNES-pm`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [numTrabajador, turno, lunesAm, martesAm, miercolesAm, juevesAm, viernesAm, lunesPm, martesPm, miercolesPm, juevesPm, viernesPm]
  );
  return result.insertId;
};

/**
 * Actualiza un horario existente.
 */
export const updateHorario = async (idHorario, data) => {
  const {
    turno,
    lunesAm, martesAm, miercolesAm, juevesAm, viernesAm,
    lunesPm, martesPm, miercolesPm, juevesPm, viernesPm
  } = data;
  const [result] = await db.query(
    'UPDATE `horario` SET `TURNO` = ?, `LUNES-am` = ?, `MARTES-am` = ?, `MIÉRCOLES-am` = ?, `JUEVES-am` = ?, `VIERNES-am` = ?, `LUNES-pm` = ?, `MARTES-pm` = ?, `MIÉRCOLES-pm` = ?, `JUEVES-pm` = ?, `VIERNES-pm` = ? WHERE `ID-HORARIO` = ?',
    [turno, lunesAm, martesAm, miercolesAm, juevesAm, viernesAm, lunesPm, martesPm, miercolesPm, juevesPm, viernesPm, idHorario]
  );
  return result.affectedRows;
};

/**
 * Elimina horarios de un empleado.
 */
export const deleteHorarioByNumTrabajador = async (numTrabajador) => {
  const [result] = await db.query(
    'DELETE FROM `horario` WHERE `NUM-TRABAJADOR` = ?',
    [numTrabajador]
  );
  return result.affectedRows;
};

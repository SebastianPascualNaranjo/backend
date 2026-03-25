import db from '../config/DB.js';

/**
 * Obtiene todos los empleados.
 */
export const getAllEmpleados = async () => {
  const [rows] = await db.query(
    'SELECT `ID-EMPLEADO`, `NUM-TRABAJADOR`, `CURP`, `NOMBRE`, `A-PATERNO`, `A-MATERNO`, `PUESTO`, `DEPARTAMENTO` FROM `empleado` ORDER BY `ID-EMPLEADO` DESC'
  );
  return rows;
};

/**
 * Obtiene un empleado por NUM-TRABAJADOR.
 */
export const getEmpleadoByNumTrabajador = async (numTrabajador) => {
  const [rows] = await db.query(
    'SELECT `ID-EMPLEADO`, `NUM-TRABAJADOR`, `CURP`, `NOMBRE`, `A-PATERNO`, `A-MATERNO`, `PUESTO`, `DEPARTAMENTO` FROM `empleado` WHERE `NUM-TRABAJADOR` = ?',
    [numTrabajador]
  );
  return rows[0] || null;
};

/**
 * Obtiene un empleado por ID-EMPLEADO.
 */
export const getEmpleadoById = async (id) => {
  const [rows] = await db.query(
    'SELECT `ID-EMPLEADO`, `NUM-TRABAJADOR`, `CURP`, `NOMBRE`, `A-PATERNO`, `A-MATERNO`, `PUESTO`, `DEPARTAMENTO` FROM `empleado` WHERE `ID-EMPLEADO` = ?',
    [id]
  );
  return rows[0] || null;
};

/**
 * Crea un nuevo empleado.
 */
export const createEmpleado = async (data) => {
  const { numTrabajador, curp, nombre, aPaterno, aMaterno, puesto, departamento, pws, fotoPerfil } = data;
  const [result] = await db.query(
    'INSERT INTO `empleado` (`NUM-TRABAJADOR`, `CURP`, `NOMBRE`, `A-PATERNO`, `A-MATERNO`, `PUESTO`, `DEPARTAMENTO`, `pws`, `foto_perfil`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [numTrabajador, curp, nombre, aPaterno, aMaterno, puesto, departamento, pws, fotoPerfil || null]
  );
  return result.insertId;
};

/**
 * Actualiza un empleado existente.
 */
export const updateEmpleado = async (numTrabajador, data) => {
  const { curp, nombre, aPaterno, aMaterno, puesto, departamento } = data;
  const [result] = await db.query(
    'UPDATE `empleado` SET `CURP` = ?, `NOMBRE` = ?, `A-PATERNO` = ?, `A-MATERNO` = ?, `PUESTO` = ?, `DEPARTAMENTO` = ? WHERE `NUM-TRABAJADOR` = ?',
    [curp, nombre, aPaterno, aMaterno, puesto, departamento, numTrabajador]
  );
  return result.affectedRows;
};

/**
 * Elimina un empleado (el trigger before_delete_empleado guarda en auditoría).
 */
export const deleteEmpleado = async (numTrabajador) => {
  const [result] = await db.query(
    'DELETE FROM `empleado` WHERE `NUM-TRABAJADOR` = ?',
    [numTrabajador]
  );
  return result.affectedRows;
};

/**
 * Obtiene un empleado con foto_perfil por NUM-TRABAJADOR.
 */
export const getEmpleadoConFoto = async (numTrabajador) => {
  const [rows] = await db.query(
    'SELECT `ID-EMPLEADO`, `NUM-TRABAJADOR`, `CURP`, `NOMBRE`, `A-PATERNO`, `A-MATERNO`, `PUESTO`, `DEPARTAMENTO`, `foto_perfil` FROM `empleado` WHERE `NUM-TRABAJADOR` = ?',
    [numTrabajador]
  );
  return rows[0] || null;
};

/**
 * Actualiza la foto de perfil de un empleado.
 */
export const updateFotoPerfil = async (numTrabajador, fotoPath) => {
  const [result] = await db.query(
    'UPDATE `empleado` SET `foto_perfil` = ? WHERE `NUM-TRABAJADOR` = ?',
    [fotoPath, numTrabajador]
  );
  return result.affectedRows;
};

/**
 * Busca empleados por nombre o CURP.
 */
export const searchEmpleados = async (query) => {
  const search = `%${query}%`;
  const [rows] = await db.query(
    'SELECT `ID-EMPLEADO`, `NUM-TRABAJADOR`, `CURP`, `NOMBRE`, `A-PATERNO`, `A-MATERNO`, `PUESTO`, `DEPARTAMENTO` FROM `empleado` WHERE `NOMBRE` LIKE ? OR `CURP` LIKE ? OR `NUM-TRABAJADOR` LIKE ?',
    [search, search, search]
  );
  return rows;
};

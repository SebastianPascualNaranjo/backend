import db from '../config/DB.js';

/**
 * Busca un administrador por usuario.
 */
export const findAdminByUsuario = async (usuario) => {
  const [rows] = await db.query(
    'SELECT `TIPO`, `usuario`, `PASSWORD` FROM `administrador` WHERE `usuario` = ?',
    [usuario]
  );
  return rows[0] || null;
};

/**
 * Busca un empleado por NUM-TRABAJADOR (para login de empleados).
 */
export const findEmpleadoByNumTrabajador = async (numTrabajador) => {
  const [rows] = await db.query(
    'SELECT `ID-EMPLEADO`, `NUM-TRABAJADOR`, `CURP`, `NOMBRE`, `A-PATERNO`, `A-MATERNO`, `PUESTO`, `DEPARTAMENTO`, `pws` FROM `empleado` WHERE `NUM-TRABAJADOR` = ?',
    [numTrabajador]
  );
  return rows[0] || null;
};

/**
 * Actualiza la contraseña hasheada de un administrador.
 */
export const updateAdminPassword = async (usuario, hashedPassword) => {
  const [result] = await db.query(
    'UPDATE `administrador` SET `PASSWORD` = ? WHERE `usuario` = ?',
    [hashedPassword, usuario]
  );
  return result.affectedRows;
};

/**
 * Actualiza la contraseña hasheada de un empleado.
 */
export const updateEmpleadoPassword = async (numTrabajador, hashedPassword) => {
  const [result] = await db.query(
    'UPDATE `empleado` SET `pws` = ? WHERE `NUM-TRABAJADOR` = ?',
    [hashedPassword, numTrabajador]
  );
  return result.affectedRows;
};

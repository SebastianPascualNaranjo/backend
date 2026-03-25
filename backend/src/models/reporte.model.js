import db from '../config/DB.js';

/**
 * Reporte individual: asistencia + incidencias + estado de un empleado en un rango de fechas.
 */
export const getReporteIndividual = async (numTrabajador, fechaInicio, fechaFin) => {
  // Datos del empleado
  const [empleado] = await db.query(
    'SELECT `ID-EMPLEADO`, `NUM-TRABAJADOR`, `CURP`, `NOMBRE`, `A-PATERNO`, `A-MATERNO`, `PUESTO`, `DEPARTAMENTO` FROM `empleado` WHERE `NUM-TRABAJADOR` = ?',
    [numTrabajador]
  );

  // Asistencias en el rango
  const [asistencias] = await db.query(
    'SELECT a.`ID-ASISTENCIA`, a.`FECHA`, a.`ENTRADA`, a.`SALIDA`, a.`ID-INCIDENCIA` FROM `asistencia` a WHERE a.`NUM-TRABAJADOR` = ? AND a.`FECHA` BETWEEN ? AND ? ORDER BY a.`FECHA` ASC',
    [numTrabajador, fechaInicio, fechaFin]
  );

  // Incidencias en el rango
  const [incidencias] = await db.query(
    'SELECT `ID-INCIDENCIA`, `FECHA`, `DESCRIPCION` FROM `incidencias` WHERE `NUM-TRABAJADOR` = ? AND `FECHA` BETWEEN ? AND ? ORDER BY `FECHA` ASC',
    [numTrabajador, fechaInicio, fechaFin]
  );

  // Estados en el rango
  const [estados] = await db.query(
    'SELECT `FECHA`, `ESTATUS` FROM `estado` WHERE `NUM-TRABAJADOR` = ? AND `FECHA` BETWEEN ? AND ? ORDER BY `FECHA` ASC',
    [numTrabajador, fechaInicio, fechaFin]
  );

  return {
    empleado: empleado[0] || null,
    asistencias,
    incidencias,
    estados,
    resumen: {
      totalAsistencias: asistencias.length,
      totalIncidencias: incidencias.length,
      puntuales: estados.filter(e => e.ESTATUS === 'PUNTUAL').length,
      retardos: estados.filter(e => e.ESTATUS === 'RETARDO').length
    }
  };
};

/**
 * Reporte general: resumen de todos los empleados en un rango de fechas.
 */
export const getReporteGeneral = async (fechaInicio, fechaFin) => {
  const [rows] = await db.query(
    `SELECT 
      e.\`NUM-TRABAJADOR\`,
      e.\`NOMBRE\`,
      e.\`A-PATERNO\`,
      e.\`A-MATERNO\`,
      e.\`PUESTO\`,
      e.\`DEPARTAMENTO\`,
      COUNT(DISTINCT a.\`ID-ASISTENCIA\`) AS total_asistencias,
      COUNT(DISTINCT i.\`ID-INCIDENCIA\`) AS total_incidencias,
      SUM(CASE WHEN es.\`ESTATUS\` = 'PUNTUAL' THEN 1 ELSE 0 END) AS puntuales,
      SUM(CASE WHEN es.\`ESTATUS\` = 'RETARDO' THEN 1 ELSE 0 END) AS retardos
    FROM \`empleado\` e
    LEFT JOIN \`asistencia\` a ON e.\`NUM-TRABAJADOR\` = a.\`NUM-TRABAJADOR\` AND a.\`FECHA\` BETWEEN ? AND ?
    LEFT JOIN \`incidencias\` i ON e.\`NUM-TRABAJADOR\` = i.\`NUM-TRABAJADOR\` AND i.\`FECHA\` BETWEEN ? AND ?
    LEFT JOIN \`estado\` es ON e.\`NUM-TRABAJADOR\` = es.\`NUM-TRABAJADOR\` AND es.\`FECHA\` BETWEEN ? AND ?
    GROUP BY e.\`NUM-TRABAJADOR\`, e.\`NOMBRE\`, e.\`A-PATERNO\`, e.\`A-MATERNO\`, e.\`PUESTO\`, e.\`DEPARTAMENTO\`
    ORDER BY e.\`NOMBRE\` ASC`,
    [fechaInicio, fechaFin, fechaInicio, fechaFin, fechaInicio, fechaFin]
  );
  return rows;
};

/**
 * Obtiene registros de auditoría de bajas.
 */
export const getAuditoriaBajas = async () => {
  const [rows] = await db.query(
    'SELECT * FROM `auditoria_bajas` ORDER BY `fecha_baja` DESC'
  );
  return rows;
};

/**
 * Obtiene registros de auditoría de cambios.
 */
export const getAuditoriaCambios = async () => {
  const [rows] = await db.query(
    'SELECT * FROM `auditoria_cambios_empleado` ORDER BY `fecha_cambio` DESC'
  );
  return rows;
};

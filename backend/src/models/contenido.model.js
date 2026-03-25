import db from '../config/DB.js';

// ==========================================
// Contenido de Páginas (contenido_paginas)
// ==========================================

/**
 * Obtiene el contenido de una página por su identificador.
 */
export const getContenidoPaginaByPagina = async (pagina) => {
  const [rows] = await db.query(
    'SELECT `id`, `pagina`, `titulo`, `contenido`, `ultima_actualizacion` FROM `contenido_paginas` WHERE `pagina` = ?',
    [pagina]
  );
  return rows[0] || null;
};

/**
 * Obtiene todos los contenidos de páginas.
 */
export const getAllContenidoPaginas = async () => {
  const [rows] = await db.query(
    'SELECT `id`, `pagina`, `titulo`, `contenido`, `ultima_actualizacion` FROM `contenido_paginas`'
  );
  return rows;
};

/**
 * Actualiza el contenido de una página (trigger guarda historial).
 */
export const updateContenidoPagina = async (id, data) => {
  const { titulo, contenido } = data;
  const [result] = await db.query(
    'UPDATE `contenido_paginas` SET `titulo` = ?, `contenido` = ? WHERE `id` = ?',
    [titulo, contenido, id]
  );
  return result.affectedRows;
};

// ==========================================
// Contenido / Archivos por sección (contenido)
// ==========================================

/**
 * Obtiene archivos de contenido por sección.
 */
export const getContenidoBySeccion = async (seccion) => {
  const [rows] = await db.query(
    'SELECT `id`, `seccion`, `titulo`, `archivo`, `fecha` FROM `contenido` WHERE `seccion` = ? ORDER BY `fecha` DESC',
    [seccion]
  );
  return rows;
};

/**
 * Obtiene todos los contenidos.
 */
export const getAllContenido = async () => {
  const [rows] = await db.query(
    'SELECT `id`, `seccion`, `titulo`, `archivo`, `fecha` FROM `contenido` ORDER BY `fecha` DESC'
  );
  return rows;
};

/**
 * Crea un nuevo contenido/archivo.
 */
export const createContenido = async (data) => {
  const { seccion, titulo, archivo, fecha } = data;
  const [result] = await db.query(
    'INSERT INTO `contenido` (`seccion`, `titulo`, `archivo`, `fecha`) VALUES (?, ?, ?, ?)',
    [seccion, titulo, archivo, fecha || new Date()]
  );
  return result.insertId;
};

/**
 * Elimina un contenido/archivo.
 */
export const deleteContenido = async (id) => {
  const [result] = await db.query(
    'DELETE FROM `contenido` WHERE `id` = ?',
    [id]
  );
  return result.affectedRows;
};

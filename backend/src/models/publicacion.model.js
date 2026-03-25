import db from '../config/DB.js';

/**
 * Obtiene todas las publicaciones (sin imagen binaria para listado).
 */
export const getAllPublicaciones = async () => {
  const [rows] = await db.query(
    'SELECT `id`, `titulo`, `contenido`, `fecha`, `tipo_imagen`, `nombre_imagen`, `created_at`, `updated_at` FROM `publicaciones` ORDER BY `fecha` DESC'
  );
  return rows;
};

/**
 * Obtiene una publicación por ID (incluye imagen).
 */
export const getPublicacionById = async (id) => {
  const [rows] = await db.query(
    'SELECT `id`, `titulo`, `contenido`, `fecha`, `imagen`, `tipo_imagen`, `nombre_imagen` FROM `publicaciones` WHERE `id` = ?',
    [id]
  );
  return rows[0] || null;
};

/**
 * Crea una nueva publicación.
 */
export const createPublicacion = async (data) => {
  const { titulo, contenido, fecha, imagen, tipoImagen, nombreImagen } = data;
  const [result] = await db.query(
    'INSERT INTO `publicaciones` (`titulo`, `contenido`, `fecha`, `imagen`, `tipo_imagen`, `nombre_imagen`) VALUES (?, ?, ?, ?, ?, ?)',
    [titulo, contenido, fecha || new Date(), imagen || null, tipoImagen || null, nombreImagen || null]
  );
  return result.insertId;
};

/**
 * Actualiza una publicación.
 */
export const updatePublicacion = async (id, data) => {
  const { titulo, contenido, imagen, tipoImagen, nombreImagen } = data;
  if (imagen) {
    const [result] = await db.query(
      'UPDATE `publicaciones` SET `titulo` = ?, `contenido` = ?, `imagen` = ?, `tipo_imagen` = ?, `nombre_imagen` = ? WHERE `id` = ?',
      [titulo, contenido, imagen, tipoImagen, nombreImagen, id]
    );
    return result.affectedRows;
  } else {
    const [result] = await db.query(
      'UPDATE `publicaciones` SET `titulo` = ?, `contenido` = ? WHERE `id` = ?',
      [titulo, contenido, id]
    );
    return result.affectedRows;
  }
};

/**
 * Elimina una publicación.
 */
export const deletePublicacion = async (id) => {
  const [result] = await db.query(
    'DELETE FROM `publicaciones` WHERE `id` = ?',
    [id]
  );
  return result.affectedRows;
};

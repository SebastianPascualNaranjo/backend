import db from '../config/DB.js';

/**
 * Obtiene todas las imágenes activas.
 */
export const getImagenesActivas = async () => {
  const [rows] = await db.query(
    'SELECT `id`, `descripcion`, `imagen`, `activa` FROM `imagenes` WHERE `activa` = 1'
  );
  return rows;
};

/**
 * Obtiene todas las imágenes.
 */
export const getAllImagenes = async () => {
  const [rows] = await db.query(
    'SELECT `id`, `descripcion`, `activa` FROM `imagenes`'
  );
  return rows;
};

/**
 * Obtiene una imagen por ID.
 */
export const getImagenById = async (id) => {
  const [rows] = await db.query(
    'SELECT `id`, `descripcion`, `imagen`, `activa` FROM `imagenes` WHERE `id` = ?',
    [id]
  );
  return rows[0] || null;
};

/**
 * Crea una nueva imagen.
 */
export const createImagen = async (data) => {
  const { descripcion, imagen, activa } = data;
  const [result] = await db.query(
    'INSERT INTO `imagenes` (`descripcion`, `imagen`, `activa`) VALUES (?, ?, ?)',
    [descripcion, imagen, activa || 0]
  );
  return result.insertId;
};

/**
 * Actualiza estado activo de imagen.
 */
export const toggleImagen = async (id, activa) => {
  const [result] = await db.query(
    'UPDATE `imagenes` SET `activa` = ? WHERE `id` = ?',
    [activa, id]
  );
  return result.affectedRows;
};

/**
 * Elimina una imagen.
 */
export const deleteImagen = async (id) => {
  const [result] = await db.query(
    'DELETE FROM `imagenes` WHERE `id` = ?',
    [id]
  );
  return result.affectedRows;
};

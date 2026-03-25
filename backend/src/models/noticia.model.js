import db from '../config/DB.js';

/**
 * Obtiene todas las noticias.
 */
export const getAllNoticias = async () => {
  const [rows] = await db.query(
    'SELECT `id`, `titulo`, `contenido`, `fecha`, `imagenes` FROM `noticias` ORDER BY `fecha` DESC'
  );
  return rows;
};

/**
 * Obtiene una noticia por ID.
 */
export const getNoticiaById = async (id) => {
  const [rows] = await db.query(
    'SELECT `id`, `titulo`, `contenido`, `fecha`, `imagenes` FROM `noticias` WHERE `id` = ?',
    [id]
  );
  return rows[0] || null;
};

/**
 * Crea una nueva noticia.
 */
export const createNoticia = async (data) => {
  const { titulo, contenido, fecha, imagenes } = data;
  const [result] = await db.query(
    'INSERT INTO `noticias` (`titulo`, `contenido`, `fecha`, `imagenes`) VALUES (?, ?, ?, ?)',
    [titulo, contenido, fecha || new Date(), imagenes ? JSON.stringify(imagenes) : null]
  );
  return result.insertId;
};

/**
 * Actualiza una noticia.
 */
export const updateNoticia = async (id, data) => {
  const { titulo, contenido, fecha, imagenes } = data;
  const [result] = await db.query(
    'UPDATE `noticias` SET `titulo` = ?, `contenido` = ?, `fecha` = ?, `imagenes` = ? WHERE `id` = ?',
    [titulo, contenido, fecha, imagenes ? JSON.stringify(imagenes) : null, id]
  );
  return result.affectedRows;
};

/**
 * Elimina una noticia.
 */
export const deleteNoticia = async (id) => {
  const [result] = await db.query(
    'DELETE FROM `noticias` WHERE `id` = ?',
    [id]
  );
  return result.affectedRows;
};

import db from '../config/DB.js';

/**
 * Obtiene todos los mensajes de contacto.
 */
export const getAllContactos = async () => {
  const [rows] = await db.query(
    'SELECT `id`, `correo`, `mensaje`, `fecha` FROM `contacto` ORDER BY `fecha` DESC'
  );
  return rows;
};

/**
 * Crea un nuevo mensaje de contacto.
 */
export const createContacto = async (data) => {
  const { correo, mensaje } = data;
  const [result] = await db.query(
    'INSERT INTO `contacto` (`correo`, `mensaje`, `fecha`) VALUES (?, ?, NOW())',
    [correo, mensaje]
  );
  return result.insertId;
};

/**
 * Elimina un mensaje de contacto.
 */
export const deleteContacto = async (id) => {
  const [result] = await db.query(
    'DELETE FROM `contacto` WHERE `id` = ?',
    [id]
  );
  return result.affectedRows;
};

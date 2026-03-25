import * as noticiaModel from '../models/noticia.model.js';

/**
 * Obtiene todas las noticias (público).
 */
export const getNoticias = async (req, res) => {
  try {
    const noticias = await noticiaModel.getAllNoticias();
    res.json(noticias);
  } catch (error) {
    console.error('Error al obtener noticias:', error);
    res.status(500).json({ error: 'Error al obtener noticias' });
  }
};

/**
 * Obtiene una noticia por ID.
 */
export const getNoticiaById = async (req, res) => {
  try {
    const { id } = req.params;
    const noticia = await noticiaModel.getNoticiaById(id);
    if (!noticia) {
      return res.status(404).json({ message: 'Noticia no encontrada' });
    }
    res.json(noticia);
  } catch (error) {
    console.error('Error al obtener noticia:', error);
    res.status(500).json({ error: 'Error al obtener noticia' });
  }
};

/**
 * Crea una nueva noticia.
 */
export const createNoticia = async (req, res) => {
  try {
    const { titulo, contenido, fecha, imagenes } = req.body;

    if (!titulo || !contenido) {
      return res.status(400).json({ message: 'titulo y contenido son obligatorios' });
    }

    const id = await noticiaModel.createNoticia({ titulo, contenido, fecha, imagenes });
    res.status(201).json({ message: 'Noticia creada exitosamente', id });
  } catch (error) {
    console.error('Error al crear noticia:', error);
    res.status(500).json({ error: 'Error al crear noticia' });
  }
};

/**
 * Actualiza una noticia.
 */
export const updateNoticia = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, contenido, fecha, imagenes } = req.body;

    const existe = await noticiaModel.getNoticiaById(id);
    if (!existe) {
      return res.status(404).json({ message: 'Noticia no encontrada' });
    }

    await noticiaModel.updateNoticia(id, {
      titulo: titulo || existe.titulo,
      contenido: contenido || existe.contenido,
      fecha: fecha || existe.fecha,
      imagenes: imagenes || (existe.imagenes ? JSON.parse(existe.imagenes) : null)
    });

    res.json({ message: 'Noticia actualizada exitosamente' });
  } catch (error) {
    console.error('Error al actualizar noticia:', error);
    res.status(500).json({ error: 'Error al actualizar noticia' });
  }
};

/**
 * Elimina una noticia.
 */
export const deleteNoticia = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await noticiaModel.deleteNoticia(id);

    if (affected === 0) {
      return res.status(404).json({ message: 'Noticia no encontrada' });
    }

    res.json({ message: 'Noticia eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar noticia:', error);
    res.status(500).json({ error: 'Error al eliminar noticia' });
  }
};

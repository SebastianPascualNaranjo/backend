import * as publicacionModel from '../models/publicacion.model.js';

/**
 * Obtiene todas las publicaciones (sin imagen binaria).
 */
export const getPublicaciones = async (req, res) => {
  try {
    const publicaciones = await publicacionModel.getAllPublicaciones();
    res.json(publicaciones);
  } catch (error) {
    console.error('Error al obtener publicaciones:', error);
    res.status(500).json({ error: 'Error al obtener publicaciones' });
  }
};

/**
 * Obtiene la imagen de una publicación (servir como binario).
 */
export const getPublicacionImagen = async (req, res) => {
  try {
    const { id } = req.params;
    const pub = await publicacionModel.getPublicacionById(id);
    if (!pub || !pub.imagen) {
      return res.status(404).json({ message: 'Imagen no encontrada' });
    }
    res.set('Content-Type', pub.tipo_imagen || 'image/jpeg');
    res.send(pub.imagen);
  } catch (error) {
    console.error('Error al obtener imagen:', error);
    res.status(500).json({ error: 'Error al obtener imagen' });
  }
};

/**
 * Crea una nueva publicación (con upload de imagen via multer).
 */
export const createPublicacion = async (req, res) => {
  try {
    const { titulo, contenido } = req.body;

    if (!titulo || !contenido) {
      return res.status(400).json({ message: 'titulo y contenido son obligatorios' });
    }

    const data = {
      titulo,
      contenido,
      fecha: new Date(),
      imagen: req.file ? req.file.buffer : null,
      tipoImagen: req.file ? req.file.mimetype : null,
      nombreImagen: req.file ? req.file.originalname : null
    };

    const id = await publicacionModel.createPublicacion(data);
    res.status(201).json({ message: 'Publicación creada exitosamente', id });
  } catch (error) {
    console.error('Error al crear publicación:', error);
    res.status(500).json({ error: 'Error al crear publicación' });
  }
};

/**
 * Actualiza una publicación.
 */
export const updatePublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, contenido } = req.body;

    const data = {
      titulo,
      contenido,
      imagen: req.file ? req.file.buffer : null,
      tipoImagen: req.file ? req.file.mimetype : null,
      nombreImagen: req.file ? req.file.originalname : null
    };

    const affected = await publicacionModel.updatePublicacion(id, data);
    if (affected === 0) {
      return res.status(404).json({ message: 'Publicación no encontrada' });
    }

    res.json({ message: 'Publicación actualizada exitosamente' });
  } catch (error) {
    console.error('Error al actualizar publicación:', error);
    res.status(500).json({ error: 'Error al actualizar publicación' });
  }
};

/**
 * Elimina una publicación.
 */
export const deletePublicacion = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await publicacionModel.deletePublicacion(id);

    if (affected === 0) {
      return res.status(404).json({ message: 'Publicación no encontrada' });
    }

    res.json({ message: 'Publicación eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar publicación:', error);
    res.status(500).json({ error: 'Error al eliminar publicación' });
  }
};

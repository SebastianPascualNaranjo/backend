import * as imagenModel from '../models/imagen.model.js';

/**
 * Obtiene todas las imágenes activas (público).
 */
export const getImagenesActivas = async (req, res) => {
  try {
    const imagenes = await imagenModel.getImagenesActivas();
    // Convertir binario a base64 para respuesta JSON
    const result = imagenes.map(img => ({
      id: img.id,
      descripcion: img.descripcion,
      imagen: img.imagen ? Buffer.from(img.imagen).toString('base64') : null,
      activa: img.activa
    }));
    res.json(result);
  } catch (error) {
    console.error('Error al obtener imágenes:', error);
    res.status(500).json({ error: 'Error al obtener imágenes' });
  }
};

/**
 * Obtiene todas las imágenes (admin, sin binario).
 */
export const getAllImagenes = async (req, res) => {
  try {
    const imagenes = await imagenModel.getAllImagenes();
    res.json(imagenes);
  } catch (error) {
    console.error('Error al obtener imágenes:', error);
    res.status(500).json({ error: 'Error al obtener imágenes' });
  }
};

/**
 * Sirve una imagen por ID como binario.
 */
export const getImagenById = async (req, res) => {
  try {
    const { id } = req.params;
    const img = await imagenModel.getImagenById(id);
    if (!img || !img.imagen) {
      return res.status(404).json({ message: 'Imagen no encontrada' });
    }
    res.set('Content-Type', 'image/jpeg');
    res.send(img.imagen);
  } catch (error) {
    console.error('Error al obtener imagen:', error);
    res.status(500).json({ error: 'Error al obtener imagen' });
  }
};

/**
 * Sube una nueva imagen.
 */
export const createImagen = async (req, res) => {
  try {
    const { descripcion, activa } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Se requiere una imagen' });
    }

    const id = await imagenModel.createImagen({
      descripcion: descripcion || '',
      imagen: req.file.buffer,
      activa: activa || 0
    });

    res.status(201).json({ message: 'Imagen subida exitosamente', id });
  } catch (error) {
    console.error('Error al subir imagen:', error);
    res.status(500).json({ error: 'Error al subir imagen' });
  }
};

/**
 * Activa/desactiva una imagen.
 */
export const toggleImagen = async (req, res) => {
  try {
    const { id } = req.params;
    const { activa } = req.body;

    const affected = await imagenModel.toggleImagen(id, activa ? 1 : 0);
    if (affected === 0) {
      return res.status(404).json({ message: 'Imagen no encontrada' });
    }

    res.json({ message: 'Estado de imagen actualizado' });
  } catch (error) {
    console.error('Error al actualizar imagen:', error);
    res.status(500).json({ error: 'Error al actualizar imagen' });
  }
};

/**
 * Elimina una imagen.
 */
export const deleteImagen = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await imagenModel.deleteImagen(id);

    if (affected === 0) {
      return res.status(404).json({ message: 'Imagen no encontrada' });
    }

    res.json({ message: 'Imagen eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar imagen:', error);
    res.status(500).json({ error: 'Error al eliminar imagen' });
  }
};

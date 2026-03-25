import * as contenidoModel from '../models/contenido.model.js';

// ==========================================
// Contenido de Páginas
// ==========================================

/**
 * Obtiene el contenido de una página por identificador (público).
 */
export const getContenidoPagina = async (req, res) => {
  try {
    const { pagina } = req.params;
    const contenido = await contenidoModel.getContenidoPaginaByPagina(pagina);
    if (!contenido) {
      return res.status(404).json({ message: 'Página no encontrada' });
    }
    res.json(contenido);
  } catch (error) {
    console.error('Error al obtener contenido de página:', error);
    res.status(500).json({ error: 'Error al obtener contenido' });
  }
};

/**
 * Obtiene todos los contenidos de páginas.
 */
export const getAllContenidoPaginas = async (req, res) => {
  try {
    const paginas = await contenidoModel.getAllContenidoPaginas();
    res.json(paginas);
  } catch (error) {
    console.error('Error al obtener páginas:', error);
    res.status(500).json({ error: 'Error al obtener páginas' });
  }
};

/**
 * Actualiza el contenido de una página (trigger guarda historial).
 */
export const updateContenidoPagina = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, contenido } = req.body;

    if (!titulo && !contenido) {
      return res.status(400).json({ message: 'Se requiere titulo o contenido para actualizar' });
    }

    const affected = await contenidoModel.updateContenidoPagina(id, { titulo, contenido });
    if (affected === 0) {
      return res.status(404).json({ message: 'Página no encontrada' });
    }

    res.json({ message: 'Contenido actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar contenido:', error);
    res.status(500).json({ error: 'Error al actualizar contenido' });
  }
};

// ==========================================
// Contenido / Archivos por sección
// ==========================================

/**
 * Obtiene archivos de contenido por sección.
 */
export const getContenidoBySeccion = async (req, res) => {
  try {
    const { seccion } = req.params;
    const contenidos = await contenidoModel.getContenidoBySeccion(seccion);
    res.json(contenidos);
  } catch (error) {
    console.error('Error al obtener contenido:', error);
    res.status(500).json({ error: 'Error al obtener contenido' });
  }
};

/**
 * Obtiene todos los contenidos/archivos.
 */
export const getAllContenido = async (req, res) => {
  try {
    const contenidos = await contenidoModel.getAllContenido();
    res.json(contenidos);
  } catch (error) {
    console.error('Error al obtener contenidos:', error);
    res.status(500).json({ error: 'Error al obtener contenidos' });
  }
};

/**
 * Crea un nuevo contenido/archivo.
 */
export const createContenido = async (req, res) => {
  try {
    const { seccion, titulo, archivo, fecha } = req.body;

    if (!seccion || !titulo) {
      return res.status(400).json({ message: 'seccion y titulo son obligatorios' });
    }

    const id = await contenidoModel.createContenido({ seccion, titulo, archivo, fecha });
    res.status(201).json({ message: 'Contenido creado exitosamente', id });
  } catch (error) {
    console.error('Error al crear contenido:', error);
    res.status(500).json({ error: 'Error al crear contenido' });
  }
};

/**
 * Elimina un contenido/archivo.
 */
export const deleteContenido = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await contenidoModel.deleteContenido(id);

    if (affected === 0) {
      return res.status(404).json({ message: 'Contenido no encontrado' });
    }

    res.json({ message: 'Contenido eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar contenido:', error);
    res.status(500).json({ error: 'Error al eliminar contenido' });
  }
};

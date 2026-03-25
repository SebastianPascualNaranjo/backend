import * as incidenciaModel from '../models/incidencia.model.js';

/**
 * Obtiene todas las incidencias (o por empleado).
 */
export const getIncidencias = async (req, res) => {
  try {
    const { numTrabajador } = req.query;

    let incidencias;
    if (numTrabajador) {
      incidencias = await incidenciaModel.getIncidenciasByNumTrabajador(numTrabajador);
    } else {
      incidencias = await incidenciaModel.getAllIncidencias();
    }

    res.json(incidencias);
  } catch (error) {
    console.error('Error al obtener incidencias:', error);
    res.status(500).json({ error: 'Error al obtener incidencias' });
  }
};

/**
 * Crea una nueva incidencia.
 */
export const createIncidencia = async (req, res) => {
  try {
    const { numTrabajador, curp, fecha, descripcion } = req.body;

    if (!numTrabajador || !fecha || !descripcion) {
      return res.status(400).json({ message: 'numTrabajador, fecha y descripcion son obligatorios' });
    }

    const id = await incidenciaModel.createIncidencia({
      numTrabajador,
      curp: curp || '',
      fecha,
      descripcion
    });

    res.status(201).json({ message: 'Incidencia registrada exitosamente', id });
  } catch (error) {
    console.error('Error al crear incidencia:', error);
    res.status(500).json({ error: 'Error al crear incidencia' });
  }
};

/**
 * Elimina una incidencia.
 */
export const deleteIncidencia = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await incidenciaModel.deleteIncidencia(id);

    if (affected === 0) {
      return res.status(404).json({ message: 'Incidencia no encontrada' });
    }

    res.json({ message: 'Incidencia eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar incidencia:', error);
    res.status(500).json({ error: 'Error al eliminar incidencia' });
  }
};

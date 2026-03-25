import * as estadoModel from '../models/estado.model.js';

/**
 * Obtiene los estados de puntualidad de un empleado.
 */
export const getEstados = async (req, res) => {
  try {
    const { numTrabajador } = req.params;
    const estados = await estadoModel.getEstadoByNumTrabajador(numTrabajador);
    res.json(estados);
  } catch (error) {
    console.error('Error al obtener estados:', error);
    res.status(500).json({ error: 'Error al obtener estados' });
  }
};

/**
 * Crea un registro de estado manualmente.
 */
export const createEstado = async (req, res) => {
  try {
    const { numTrabajador, fecha, estatus } = req.body;

    if (!numTrabajador || !fecha || !estatus) {
      return res.status(400).json({ message: 'numTrabajador, fecha y estatus son obligatorios' });
    }

    if (!['PUNTUAL', 'RETARDO'].includes(estatus)) {
      return res.status(400).json({ message: 'estatus debe ser PUNTUAL o RETARDO' });
    }

    const id = await estadoModel.createEstado({ numTrabajador, fecha, estatus });
    res.status(201).json({ message: 'Estado registrado exitosamente', id });
  } catch (error) {
    console.error('Error al crear estado:', error);
    res.status(500).json({ error: 'Error al crear estado' });
  }
};

import * as horarioModel from '../models/horario.model.js';

/**
 * Obtiene el horario de un empleado.
 */
export const getHorario = async (req, res) => {
  try {
    const { numTrabajador } = req.params;
    const horario = await horarioModel.getHorarioByNumTrabajador(numTrabajador);
    if (!horario) {
      return res.status(404).json({ message: 'Horario no encontrado' });
    }
    res.json(horario);
  } catch (error) {
    console.error('Error al obtener horario:', error);
    res.status(500).json({ error: 'Error al obtener horario' });
  }
};

/**
 * Crea un nuevo horario.
 */
export const createHorario = async (req, res) => {
  try {
    const {
      numTrabajador, turno,
      lunesAm, martesAm, miercolesAm, juevesAm, viernesAm,
      lunesPm, martesPm, miercolesPm, juevesPm, viernesPm
    } = req.body;

    if (!numTrabajador || !turno) {
      return res.status(400).json({ message: 'numTrabajador y turno son obligatorios' });
    }

    const id = await horarioModel.createHorario({
      numTrabajador, turno,
      lunesAm: lunesAm || null, martesAm: martesAm || null,
      miercolesAm: miercolesAm || null, juevesAm: juevesAm || null,
      viernesAm: viernesAm || null,
      lunesPm: lunesPm || null, martesPm: martesPm || null,
      miercolesPm: miercolesPm || null, juevesPm: juevesPm || null,
      viernesPm: viernesPm || null
    });

    res.status(201).json({ message: 'Horario creado exitosamente', id });
  } catch (error) {
    console.error('Error al crear horario:', error);
    res.status(500).json({ error: 'Error al crear horario' });
  }
};

/**
 * Actualiza un horario existente.
 */
export const updateHorario = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      turno,
      lunesAm, martesAm, miercolesAm, juevesAm, viernesAm,
      lunesPm, martesPm, miercolesPm, juevesPm, viernesPm
    } = req.body;

    const affected = await horarioModel.updateHorario(id, {
      turno,
      lunesAm: lunesAm || null, martesAm: martesAm || null,
      miercolesAm: miercolesAm || null, juevesAm: juevesAm || null,
      viernesAm: viernesAm || null,
      lunesPm: lunesPm || null, martesPm: martesPm || null,
      miercolesPm: miercolesPm || null, juevesPm: juevesPm || null,
      viernesPm: viernesPm || null
    });

    if (affected === 0) {
      return res.status(404).json({ message: 'Horario no encontrado' });
    }

    res.json({ message: 'Horario actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar horario:', error);
    res.status(500).json({ error: 'Error al actualizar horario' });
  }
};

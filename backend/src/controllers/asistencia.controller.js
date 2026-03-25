import * as asistenciaModel from '../models/asistencia.model.js';
import * as estadoModel from '../models/estado.model.js';
import * as horarioModel from '../models/horario.model.js';

/**
 * Obtiene todos los registros de asistencia.
 */
export const getAsistencias = async (req, res) => {
  try {
    const { numTrabajador, fechaInicio, fechaFin } = req.query;

    let asistencias;
    if (numTrabajador && fechaInicio && fechaFin) {
      asistencias = await asistenciaModel.getAsistenciaByEmpleadoYFechas(numTrabajador, fechaInicio, fechaFin);
    } else if (fechaInicio && fechaFin) {
      asistencias = await asistenciaModel.getAsistenciaByFechas(fechaInicio, fechaFin);
    } else if (numTrabajador) {
      asistencias = await asistenciaModel.getAsistenciaByNumTrabajador(numTrabajador);
    } else {
      asistencias = await asistenciaModel.getAllAsistencia();
    }

    res.json(asistencias);
  } catch (error) {
    console.error('Error al obtener asistencias:', error);
    res.status(500).json({ error: 'Error al obtener asistencias' });
  }
};

/**
 * Registra entrada o salida de un empleado.
 */
export const registrarAsistencia = async (req, res) => {
  try {
    const { numTrabajador, fecha, entrada, salida, idIncidencia } = req.body;

    if (!numTrabajador || !fecha) {
      return res.status(400).json({ message: 'numTrabajador y fecha son obligatorios' });
    }

    // Obtener horario para ID-HORARIO
    const horario = await horarioModel.getHorarioByNumTrabajador(numTrabajador);
    const idHorario = horario ? horario['ID-HORARIO'] : null;

    const id = await asistenciaModel.createAsistencia({
      numTrabajador,
      idHorario,
      fecha,
      entrada: entrada || null,
      salida: salida || null,
      idIncidencia: idIncidencia || null
    });

    // Determinar estado de puntualidad si hay entrada y horario
    if (entrada && horario) {
      const diasMap = {
        1: 'LUNES', 2: 'MARTES', 3: 'MIÉRCOLES', 4: 'JUEVES', 5: 'VIERNES'
      };
      const diaSemana = new Date(fecha).getDay();
      const diaKey = diasMap[diaSemana];

      if (diaKey) {
        const horaEsperada = horario[`${diaKey}-am`];
        if (horaEsperada) {
          const estatus = entrada <= horaEsperada ? 'PUNTUAL' : 'RETARDO';
          await estadoModel.createEstado({ numTrabajador, fecha, estatus });
        }
      }
    }

    res.status(201).json({ message: 'Asistencia registrada exitosamente', id });
  } catch (error) {
    console.error('Error al registrar asistencia:', error);
    res.status(500).json({ error: 'Error al registrar asistencia' });
  }
};

/**
 * Actualiza un registro de asistencia (ej: registrar salida).
 */
export const updateAsistencia = async (req, res) => {
  try {
    const { id } = req.params;
    const { salida, idIncidencia } = req.body;

    const affected = await asistenciaModel.updateAsistencia(id, {
      salida: salida || null,
      idIncidencia: idIncidencia || null
    });

    if (affected === 0) {
      return res.status(404).json({ message: 'Registro de asistencia no encontrado' });
    }

    res.json({ message: 'Asistencia actualizada exitosamente' });
  } catch (error) {
    console.error('Error al actualizar asistencia:', error);
    res.status(500).json({ error: 'Error al actualizar asistencia' });
  }
};

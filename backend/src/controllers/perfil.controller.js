import bcrypt from 'bcryptjs';
import * as authModel from '../models/auth.model.js';
import * as empleadoModel from '../models/empleado.model.js';
import * as horarioModel from '../models/horario.model.js';
import * as asistenciaModel from '../models/asistencia.model.js';
import * as incidenciaModel from '../models/incidencia.model.js';
import * as estadoModel from '../models/estado.model.js';

/**
 * Obtiene el perfil completo del empleado autenticado.
 * Incluye datos personales, estado de puntualidad y horario.
 */
export const getMiPerfil = async (req, res) => {
  try {
    const numTrabajador = req.usuario.usuario; // viene del JWT

    // Datos del empleado
    const empleado = await empleadoModel.getEmpleadoByNumTrabajador(numTrabajador);
    if (!empleado) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }

    // Obtener foto_perfil
    const empleadoCompleto = await empleadoModel.getEmpleadoConFoto(numTrabajador);

    // Horario
    const horario = await horarioModel.getHorarioByNumTrabajador(numTrabajador);

    // Estados de puntualidad (últimos 30)
    const estados = await estadoModel.getEstadoByNumTrabajador(numTrabajador);

    res.json({
      empleado: {
        ...empleado,
        foto_perfil: empleadoCompleto ? empleadoCompleto.foto_perfil : null
      },
      horario,
      estados: estados.slice(0, 30)
    });
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ error: 'Error al obtener perfil' });
  }
};

/**
 * Obtiene las asistencias del empleado autenticado.
 */
export const getMisAsistencias = async (req, res) => {
  try {
    const numTrabajador = req.usuario.usuario;
    const { fechaInicio, fechaFin } = req.query;

    let asistencias;
    if (fechaInicio && fechaFin) {
      asistencias = await asistenciaModel.getAsistenciaByEmpleadoYFechas(numTrabajador, fechaInicio, fechaFin);
    } else {
      asistencias = await asistenciaModel.getAsistenciaByNumTrabajador(numTrabajador);
    }

    res.json(asistencias);
  } catch (error) {
    console.error('Error al obtener asistencias:', error);
    res.status(500).json({ error: 'Error al obtener asistencias' });
  }
};

/**
 * Obtiene las incidencias del empleado autenticado.
 */
export const getMisIncidencias = async (req, res) => {
  try {
    const numTrabajador = req.usuario.usuario;
    const incidencias = await incidenciaModel.getIncidenciasByNumTrabajador(numTrabajador);
    res.json(incidencias);
  } catch (error) {
    console.error('Error al obtener incidencias:', error);
    res.status(500).json({ error: 'Error al obtener incidencias' });
  }
};

/**
 * Cambiar contraseña del empleado autenticado.
 * Requiere: passwordActual, passwordNueva (mínimo 8 caracteres)
 */
export const cambiarPassword = async (req, res) => {
  try {
    const numTrabajador = req.usuario.usuario;
    const { passwordActual, passwordNueva } = req.body;

    if (!passwordActual || !passwordNueva) {
      return res.status(400).json({ message: 'Se requiere contraseña actual y nueva' });
    }

    if (passwordNueva.length < 8) {
      return res.status(400).json({ message: 'La nueva contraseña debe tener al menos 8 caracteres' });
    }

    // Obtener empleado con contraseña
    const empleado = await authModel.findEmpleadoByNumTrabajador(numTrabajador);
    if (!empleado) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }

    // Verificar contraseña actual
    const storedPws = empleado.pws || '';
    let passwordValida = false;
    if (storedPws.startsWith('$2a$') || storedPws.startsWith('$2b$')) {
      passwordValida = await bcrypt.compare(passwordActual, storedPws);
    } else {
      passwordValida = (passwordActual === storedPws);
    }

    if (!passwordValida) {
      return res.status(401).json({ message: 'La contraseña actual es incorrecta' });
    }

    // Hashear nueva contraseña
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(passwordNueva, salt);
    await authModel.updateEmpleadoPassword(numTrabajador, hash);

    res.json({ message: 'Contraseña actualizada exitosamente' });
  } catch (error) {
    console.error('Error al cambiar contraseña:', error);
    res.status(500).json({ error: 'Error al cambiar contraseña' });
  }
};

/**
 * Subir/actualizar foto de perfil del empleado autenticado.
 * Usa multer para recibir el archivo.
 */
export const subirFoto = async (req, res) => {
  try {
    const numTrabajador = req.usuario.usuario;

    if (!req.file) {
      return res.status(400).json({ message: 'No se proporcionó una imagen' });
    }

    const fotoPath = req.file.filename;
    await empleadoModel.updateFotoPerfil(numTrabajador, fotoPath);

    res.json({ message: 'Foto de perfil actualizada', foto_perfil: fotoPath });
  } catch (error) {
    console.error('Error al subir foto:', error);
    res.status(500).json({ error: 'Error al subir foto de perfil' });
  }
};

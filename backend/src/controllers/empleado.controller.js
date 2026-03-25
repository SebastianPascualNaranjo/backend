import bcrypt from 'bcryptjs';
import * as empleadoModel from '../models/empleado.model.js';
import * as horarioModel from '../models/horario.model.js';

/**
 * Obtiene todos los empleados.
 */
export const getEmpleados = async (req, res) => {
  try {
    const empleados = await empleadoModel.getAllEmpleados();
    res.json(empleados);
  } catch (error) {
    console.error('Error al obtener empleados:', error);
    res.status(500).json({ error: 'Error al obtener empleados' });
  }
};

/**
 * Obtiene un empleado por NUM-TRABAJADOR.
 */
export const getEmpleadoByNumTrabajador = async (req, res) => {
  try {
    const { id } = req.params;
    const empleado = await empleadoModel.getEmpleadoByNumTrabajador(id);
    if (!empleado) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }

    // Obtener horario asociado
    const horario = await horarioModel.getHorarioByNumTrabajador(id);

    res.json({ ...empleado, horario });
  } catch (error) {
    console.error('Error al obtener empleado:', error);
    res.status(500).json({ error: 'Error al obtener empleado' });
  }
};

/**
 * Crea un nuevo empleado con su horario.
 */
export const createEmpleado = async (req, res) => {
  try {
    const {
      numTrabajador, curp, nombre, aPaterno, aMaterno,
      puesto, departamento, password,
      turno, lunesAm, martesAm, miercolesAm, juevesAm, viernesAm,
      lunesPm, martesPm, miercolesPm, juevesPm, viernesPm
    } = req.body;

    // Validaciones
    if (!numTrabajador || !curp || !nombre || !aPaterno || !puesto || !departamento) {
      return res.status(400).json({ message: 'Campos obligatorios faltantes: numTrabajador, curp, nombre, aPaterno, puesto, departamento' });
    }

    // Verificar si ya existe
    const existe = await empleadoModel.getEmpleadoByNumTrabajador(numTrabajador);
    if (existe) {
      return res.status(409).json({ message: 'Ya existe un empleado con ese número de trabajador' });
    }

    // Validar y hashear contraseña
    let pws = '';
    if (password) {
      if (password.length < 8) {
        return res.status(400).json({ message: 'La contraseña debe tener al menos 8 caracteres' });
      }
      const salt = await bcrypt.genSalt(10);
      pws = await bcrypt.hash(password, salt);
    }

    // Foto de perfil si viene en el request (multer)
    let fotoPerfil = null;
    if (req.file) {
      fotoPerfil = req.file.filename;
    }

    // Crear empleado
    const empleadoId = await empleadoModel.createEmpleado({
      numTrabajador, curp, nombre, aPaterno, aMaterno: aMaterno || '',
      puesto, departamento, pws, fotoPerfil
    });

    // Crear horario si se proporcionan datos de turno
    let horarioId = null;
    if (turno) {
      horarioId = await horarioModel.createHorario({
        numTrabajador, turno,
        lunesAm: lunesAm || null, martesAm: martesAm || null,
        miercolesAm: miercolesAm || null, juevesAm: juevesAm || null,
        viernesAm: viernesAm || null,
        lunesPm: lunesPm || null, martesPm: martesPm || null,
        miercolesPm: miercolesPm || null, juevesPm: juevesPm || null,
        viernesPm: viernesPm || null
      });
    }

    res.status(201).json({
      message: 'Empleado creado exitosamente',
      empleadoId,
      horarioId
    });

  } catch (error) {
    console.error('Error al crear empleado:', error);
    res.status(500).json({ error: 'Error al crear empleado' });
  }
};

/**
 * Actualiza un empleado existente.
 */
export const updateEmpleado = async (req, res) => {
  try {
    const { id } = req.params;
    const { curp, nombre, aPaterno, aMaterno, puesto, departamento } = req.body;

    const existe = await empleadoModel.getEmpleadoByNumTrabajador(id);
    if (!existe) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }

    const affected = await empleadoModel.updateEmpleado(id, {
      curp: curp || existe.CURP,
      nombre: nombre || existe.NOMBRE,
      aPaterno: aPaterno || existe['A-PATERNO'],
      aMaterno: aMaterno !== undefined ? aMaterno : existe['A-MATERNO'],
      puesto: puesto || existe.PUESTO,
      departamento: departamento || existe.DEPARTAMENTO
    });

    res.json({ message: 'Empleado actualizado exitosamente', affectedRows: affected });
  } catch (error) {
    console.error('Error al actualizar empleado:', error);
    res.status(500).json({ error: 'Error al actualizar empleado' });
  }
};

/**
 * Elimina un empleado (trigger guarda en auditoría).
 */
export const deleteEmpleado = async (req, res) => {
  try {
    const { id } = req.params;

    const existe = await empleadoModel.getEmpleadoByNumTrabajador(id);
    if (!existe) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }

    // Eliminar horarios asociados primero
    await horarioModel.deleteHorarioByNumTrabajador(id);

    // Eliminar empleado (trigger guarda auditoría)
    const affected = await empleadoModel.deleteEmpleado(id);

    res.json({ message: 'Empleado eliminado exitosamente', affectedRows: affected });
  } catch (error) {
    console.error('Error al eliminar empleado:', error);
    res.status(500).json({ error: 'Error al eliminar empleado' });
  }
};

/**
 * Busca empleados por nombre, CURP o número de trabajador.
 */
export const searchEmpleados = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ message: 'Parámetro de búsqueda "q" requerido' });
    }
    const empleados = await empleadoModel.searchEmpleados(q);
    res.json(empleados);
  } catch (error) {
    console.error('Error en búsqueda:', error);
    res.status(500).json({ error: 'Error en la búsqueda' });
  }
};

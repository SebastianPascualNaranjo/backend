import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import * as authModel from '../models/auth.model.js';

dotenv.config();

/**
 * Login unificado para administradores y empleados.
 * Recibe: { tipo, usuario, password }
 * - tipo "Administrador" → busca en tabla administrador
 * - otros tipos → busca en tabla empleado por NUM-TRABAJADOR
 */
export const login = async (req, res) => {
  try {
    const { tipo, usuario, password } = req.body;

    if (!usuario || !password) {
      return res.status(400).json({ message: 'Usuario y contraseña son obligatorios' });
    }

    let userData = null;
    let rol = tipo || 'Empleado';

    if (tipo === 'Administrador') {
      // Buscar en tabla administrador
      const admin = await authModel.findAdminByUsuario(usuario);
      if (!admin) {
        return res.status(401).json({ message: 'Credenciales inválidas' });
      }

      // Verificar contraseña (soporta tanto hash bcrypt como texto plano legacy)
      let passwordValida = false;
      if (admin.PASSWORD.startsWith('$2a$') || admin.PASSWORD.startsWith('$2b$')) {
        passwordValida = await bcrypt.compare(password, admin.PASSWORD);
      } else {
        // Contraseña en texto plano (legacy) — comparar directamente
        passwordValida = (password === admin.PASSWORD);
        // Opcionalmente, actualizar a hash
        if (passwordValida) {
          const salt = await bcrypt.genSalt(10);
          const hash = await bcrypt.hash(password, salt);
          await authModel.updateAdminPassword(usuario, hash);
        }
      }

      if (!passwordValida) {
        return res.status(401).json({ message: 'Credenciales inválidas' });
      }

      userData = {
        id: admin.usuario,
        usuario: admin.usuario,
        tipo: admin.TIPO,
        nombre: admin.usuario
      };
      rol = admin.TIPO || 'Administrador';

    } else {
      // Buscar en tabla empleado por NUM-TRABAJADOR
      const empleado = await authModel.findEmpleadoByNumTrabajador(usuario);
      if (!empleado) {
        return res.status(401).json({ message: 'Credenciales inválidas' });
      }

      // Verificar contraseña
      let passwordValida = false;
      const storedPws = empleado.pws || '';
      if (storedPws.startsWith('$2a$') || storedPws.startsWith('$2b$')) {
        passwordValida = await bcrypt.compare(password, storedPws);
      } else {
        passwordValida = (password === storedPws);
        if (passwordValida && storedPws) {
          const salt = await bcrypt.genSalt(10);
          const hash = await bcrypt.hash(password, salt);
          await authModel.updateEmpleadoPassword(usuario, hash);
        }
      }

      if (!passwordValida) {
        return res.status(401).json({ message: 'Credenciales inválidas' });
      }

      userData = {
        id: empleado['ID-EMPLEADO'],
        numTrabajador: empleado['NUM-TRABAJADOR'],
        nombre: `${empleado.NOMBRE} ${empleado['A-PATERNO']} ${empleado['A-MATERNO']}`.trim(),
        puesto: empleado.PUESTO,
        departamento: empleado.DEPARTAMENTO
      };
      rol = tipo || empleado.PUESTO || 'Empleado';
    }

    // Generar JWT
    const token = jwt.sign(
      { id: userData.id, usuario: userData.usuario || userData.numTrabajador, rol },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      message: 'Login exitoso',
      token,
      usuario: { ...userData, rol }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error interno en el servidor' });
  }
};

/**
 * Obtiene el perfil del usuario autenticado.
 */
export const getProfile = async (req, res) => {
  try {
    res.json({ usuario: req.usuario });
  } catch (error) {
    res.status(500).json({ error: 'Error interno en el servidor' });
  }
};

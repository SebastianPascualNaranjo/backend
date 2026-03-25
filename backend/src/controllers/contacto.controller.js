import * as contactoModel from '../models/contacto.model.js';

/**
 * Obtiene todos los mensajes de contacto (protegido).
 */
export const getContactos = async (req, res) => {
  try {
    const contactos = await contactoModel.getAllContactos();
    res.json(contactos);
  } catch (error) {
    console.error('Error al obtener contactos:', error);
    res.status(500).json({ error: 'Error al obtener contactos' });
  }
};

/**
 * Crea un nuevo mensaje de contacto (público).
 */
export const createContacto = async (req, res) => {
  try {
    const { correo, mensaje } = req.body;

    if (!correo || !mensaje) {
      return res.status(400).json({ message: 'correo y mensaje son obligatorios' });
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      return res.status(400).json({ message: 'Formato de correo inválido' });
    }

    const id = await contactoModel.createContacto({ correo, mensaje });
    res.status(201).json({ message: 'Mensaje enviado exitosamente', id });
  } catch (error) {
    console.error('Error al crear contacto:', error);
    res.status(500).json({ error: 'Error al enviar mensaje' });
  }
};

/**
 * Elimina un mensaje de contacto.
 */
export const deleteContacto = async (req, res) => {
  try {
    const { id } = req.params;
    const affected = await contactoModel.deleteContacto(id);

    if (affected === 0) {
      return res.status(404).json({ message: 'Mensaje no encontrado' });
    }

    res.json({ message: 'Mensaje eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar contacto:', error);
    res.status(500).json({ error: 'Error al eliminar mensaje' });
  }
};

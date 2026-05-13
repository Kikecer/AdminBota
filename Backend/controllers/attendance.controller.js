import { getAll, create } from '../models/attendance.model.js';
import { randomUUID } from 'crypto';

export const getAsistencia = async (req, res) => {
  try {
    const data = await getAll();
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

export const createAsistencia = async (req, res) => {
  try {
    const now = new Date();
    const nuevo = {
      id: randomUUID(),
      ...req.body,
      created_at: now,
      updated_at: now,
      recorded_by_user_id: req.user?.id  
    };
    await create(nuevo);
    res.status(201).json({ message: 'Asistencia creada' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};
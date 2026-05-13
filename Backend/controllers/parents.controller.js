import { getAll, create } from '../models/parents.model.js';
import { randomUUID } from 'crypto';

const now = new Date();

export const getAcudiente = async (req, res) => {
  try {
    const data = await getAll();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Ocurrió algo', err: error });
  }
};

export const createAcudiente = async (req, res) => {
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
    res.status(201).json({ message: 'Acudiente creado' });
  } catch (error) {
    console.error(error); // solo para logs internos
    res.status(500).json({ message: 'Error interno del servidor' });
}
};
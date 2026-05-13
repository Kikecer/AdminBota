import { getAll, create } from '../models/payment.model.js';
import { randomUUID } from 'crypto';


export const getPago = async (req, res) => {
  try {
    const data = await getAll();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Ocurrió algo', err: error });
  }
};

export const createPago = async (req, res) => {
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
    res.status(201).json({ message: 'Pago creado' });
  } catch (error) {
    console.error(error); // solo para logs internos
    res.status(500).json({ message: 'Error interno del servidor' });
}
};
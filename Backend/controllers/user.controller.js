import bcrypt from "bcrypt";
import { getAll, create } from "../models/user.model.js";
import { randomUUID } from "crypto";


export const getUser = async (req, res) => {
  try{
    const data = await getAll();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Ocurrio un error al obtener el usuario', err: error });
  }
};

export const createUser = async (req, res) => {
  try {
    const {password, ...resto } = req.body;

    if (!password) {
      return res.status(400).json({ message: 'La contraseña es requerida' });
    }

    const now = new Date();
    const password_hash = await bcrypt.hash(password, 10);

    const newUser = {
      id: randomUUID(),
      ...resto,
      password_hash,
      role: resto.role || 'user',
      is_active: resto.is_active ?? 1,
      created_at: now,
      updated_at: now
    };

    await create(newUser);
    res.status(201).json({ message: 'Usuario creado correctamente' });
  } catch (error) {
    console.error(error); // solo para logs internos
    res.status(500).json({ message: 'Error interno del servidor' });
}
};
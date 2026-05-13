import { getAll, create } from '../models/student.model.js';
import { randomUUID } from 'crypto';

//  Obtener todos los estudiantes
export const getStudent = async (req, res) => {
  try {
    const data = await getAll();

    return res.status(200).json({
      ok: true,
      data
    });

  } catch (error) {
    console.error(" Error en getStudent:", error.message);

    return res.status(500).json({
      ok: false,
      message: 'Error al obtener estudiantes',
      error: error.message
    });
  }
};

//  Crear estudiante
export const createStudent = async (req, res) => {
  try {
    const now = new Date();

    //  Usuario desde el token (middleware)
    const userId = req.user?.id;

    const newStudent = {
      id: randomUUID(),
      ...req.body,
      status: req.body.status ?? 'active',
      created_at: now,
      updated_at: now
    };

    console.log(" Enviando al modelo:", newStudent);

    await create(newStudent);

    return res.status(201).json({
      ok: true,
      message: 'Estudiante creado exitosamente',
      student: newStudent
    });

  } catch (error) {
    console.error(" Error en createStudent:", error);

    return res.status(500).json({
      ok: false,
      message: 'Error al crear estudiante',
      error: error.message,
      details: error.sqlState
        ? `SQL State: ${error.sqlState}`
        : 'Error desconocido'
    });
  }
};
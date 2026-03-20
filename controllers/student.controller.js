import {
    getStudents,
    createStudentDB,
    getAsistencias,
    createAsistenciaDB,
    getPagos,
    createPagoDB,
    getNotificaciones,
    createNotificacionDB
} from "../models/student.model.js";

/* ESTUDIANTES */
export const getStudentsController = async (req, res) => {
    try {
        const data = await getStudents();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createStudentController = async (req, res) => {
    try {
        const result = await createStudentDB(req.body); // ✅ aquí el cambio

        res.json({
            message: "Creado 🚀",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/* ASISTENCIAS */
export const getAsistenciasController = async (req, res) => {
    const data = await getAsistencias();
    res.json(data);
};

export const createAsistenciaController = async (req, res) => {
    const result = await createAsistenciaDB(req.body);
    res.json({ message: "Asistencia creada", id: result.insertId });
};

/* PAGOS */
export const getPagosController = async (req, res) => {
    const data = await getPagos();
    res.json(data);
};

export const createPagoController = async (req, res) => {
    const result = await createPagoDB(req.body);
    res.json({ message: "Pago creado", id: result.insertId });
};

/* NOTIFICACIONES */
export const getNotificacionesController = async (req, res) => {
    const data = await getNotificaciones();
    res.json(data);
};

export const createNotificacionController = async (req, res) => {
    const result = await createNotificacionDB(req.body);
    res.json({ message: "Notificación enviada", id: result.insertId });
};
import { db } from "../config/db.js";

/* ================== ESTUDIANTES ================== */
export const getStudents = async () => {
    const [rows] = await db.query("SELECT * FROM estudiantes");
    return rows;
};

export const createStudentDB = async (data) => {
    const { nombre, apellido, edad, email } = data;

    const [result] = await db.query(
        "INSERT INTO estudiantes(nombre, apellido, edad, email) VALUES (?, ?, ?, ?)",
        [nombre, apellido, edad, email]
    );

    return result;
};

/* ================== ASISTENCIAS ================== */
export const getAsistencias = async () => {
    const [rows] = await db.query(`
        SELECT a.*, e.nombre 
        FROM Asistencias a
        JOIN estudiantes e ON a.id_estudiantes = e.id
    `);
    return rows;
};

export const createAsistenciaDB = async (data) => {
    const { actividad, asistencia, fecha, id_estudiantes } = data;

    const [result] = await db.query(
        "INSERT INTO Asistencias(actividad, asistencia, fecha, id_estudiantes) VALUES (?, ?, ?, ?)",
        [actividad, asistencia, fecha, id_estudiantes]
    );

    return result;
};

/* ================== PAGOS ================== */
export const getPagos = async () => {
    const [rows] = await db.query(`
        SELECT p.*, e.nombre 
        FROM Pagos p
        JOIN estudiantes e ON p.id_estudiantes = e.id
    `);
    return rows;
};

export const createPagoDB = async (data) => {
    const { pago_realizado, monto, estado, fecha, id_estudiantes } = data;

    const [result] = await db.query(
        "INSERT INTO Pagos(pago_realizado, monto, estado, fecha, id_estudiantes) VALUES (?, ?, ?, ?, ?)",
        [pago_realizado, monto, estado, fecha, id_estudiantes]
    );

    return result;
};

/* ================== NOTIFICACIONES ================== */
export const getNotificaciones = async () => {
    const [rows] = await db.query(`
        SELECT n.*, e.nombre 
        FROM notificaciones n
        JOIN estudiantes e ON n.id_estudiantes = e.id
    `);
    return rows;
};

export const createNotificacionDB = async (data) => {
    const { id_estudiantes, mensaje } = data;

    const [result] = await db.query(
        "INSERT INTO notificaciones(id_estudiantes, mensaje) VALUES (?, ?)",
        [id_estudiantes, mensaje]
    );

    return result;
};
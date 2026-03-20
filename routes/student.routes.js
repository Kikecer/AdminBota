import express from "express";
import {
    getStudentsController,
    createStudentController,
    getAsistenciasController,
    createAsistenciaController,
    getPagosController,
    createPagoController,
    getNotificacionesController,
    createNotificacionController
} from "../controllers/student.controller.js";

const router = express.Router();

/* ESTUDIANTES */
router.get("/students", getStudentsController);
router.post("/students", createStudentController);

/* ASISTENCIAS */
router.get("/asistencias", getAsistenciasController);
router.post("/asistencias", createAsistenciaController);

/* PAGOS */
router.get("/pagos", getPagosController);
router.post("/pagos", createPagoController);

/* NOTIFICACIONES */
router.get("/notificaciones", getNotificacionesController);
router.post("/notificaciones", createNotificacionController);

export default router;
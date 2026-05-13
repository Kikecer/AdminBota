import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { getAsistencia, createAsistencia } from '../controllers/attendance.controller.js';

const route = express.Router();

route.get('/asistencia', authMiddleware, getAsistencia);
route.post('/asistencia', authMiddleware, createAsistencia);


export default route;
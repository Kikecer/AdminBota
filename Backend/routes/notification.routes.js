import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { getNotificacion, createNotificacion } from '../controllers/notifications.controller.js';

const route = express.Router();

route.get('/notificacion', authMiddleware, getNotificacion);
route.post('/notificacion', authMiddleware, createNotificacion);


export default route;
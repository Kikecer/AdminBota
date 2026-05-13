import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { getAcudiente, createAcudiente } from '../controllers/parents.controller.js';

const route = express.Router();

route.get('/acudiente', authMiddleware, getAcudiente);
route.post('/acudiente', authMiddleware, createAcudiente);


export default route;
import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { getStudent, createStudent } from '../controllers/student.controller.js';

const route = express.Router();

route.get('/student', authMiddleware, getStudent);
route.post('/student', authMiddleware, createStudent);


export default route;
import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { getUser, createUser } from '../controllers/user.controller.js';

const route = express.Router();

route.get('/usuario', authMiddleware, getUser);
route.post('/usuario', authMiddleware, createUser);


export default route;
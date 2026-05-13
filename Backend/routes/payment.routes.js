import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { getPago, createPago } from '../controllers/payment.controller.js';

const route = express.Router();

route.get('/pago', authMiddleware, getPago);
route.post('/pago', authMiddleware, createPago);


export default route;
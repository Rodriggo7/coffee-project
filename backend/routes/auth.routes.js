import express from 'express';
import AuthController from '../controllers/AuthController.js';

const router = express.Router();

// Definimos las rutas y qué función del controlador las atiende
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);

export default router;
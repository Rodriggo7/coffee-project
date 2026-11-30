import express from 'express';
import ProductController from '../controllers/ProductController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { isAdmin } from '../middlewares/roleMiddleware.js';

const router = express.Router();

// Rutas Públicas
router.get('/', ProductController.getAll);
// Rutas Privadas/protegidas - Solo Admins
router.post('/', authenticate, isAdmin, ProductController.create);
// requieren id
router.put('/:id', authenticate, isAdmin, ProductController.update);
router.delete('/:id', authenticate, isAdmin, ProductController.delete);

export default router;
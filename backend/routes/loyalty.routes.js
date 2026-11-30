import express from 'express';
import LoyaltyController from '../controllers/LoyaltyController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(authenticate);

// Rutas protegidas de programa de fidelidad
router.post('/accumulate', LoyaltyController.accumulate);
router.post('/redeem', LoyaltyController.redeem);

export default router;
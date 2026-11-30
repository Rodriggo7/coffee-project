import express from 'express';
import config, { validateConfig } from './config/config.js';
import connectDB from './config/db.js';

import { corsMiddleware } from './middlewares/corsMiddleware.js';

// --- IMPORTACIONES AL INICIO DEL ARCHIVO ---
import LoyaltyRoutes from './routes/loyalty.routes.js';
import AuthRoutes from './routes/auth.routes.js';
import UserRoutes from './routes/user.routes.js';
import ProductRoutes from './routes/product.routes.js';

validateConfig();

const app = express();

connectDB();

app.use(corsMiddleware);

app.use(express.json());

const router = express.Router();
app.use('/api', router);

// --- USO DE RUTAS AL INICIO DEL ARCHIVO ---
router.use('/loyalty', LoyaltyRoutes);
router.use('/auth', AuthRoutes);
router.use('/users', UserRoutes);
router.use('/products', ProductRoutes);

app.get('/', (req, res) => {
    res.send('API coffee is running and ready!');
});


app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});


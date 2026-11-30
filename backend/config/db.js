import mongoose from 'mongoose';
import config from './config.js';

const connectDB = async () => {
    try {
        // Opción recomendada: manejar la conexión asíncrona
        await mongoose.connect(config.dbConnection);
        console.log('Conexión exitosa a MongoDB');
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error);
        process.exit(1); // Detiene la app si no hay base de datos
    }
};

export default connectDB;
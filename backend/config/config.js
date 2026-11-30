import configLocal from './env.js';

const config = {
    port: 3000,
    ...configLocal
};

export function validateConfig() {
    const missing = [];
    if (!config.jwtKey) missing.push('JWT_KEY');
    if (!config.dbConnection) missing.push('MONGODB_URI');

    if (missing.length > 0) {
        throw new Error(
            `Faltan variables de entorno requeridas: ${missing.join(', ')}. Revisa backend/.env.example.`
        );
    }
}

export default config;
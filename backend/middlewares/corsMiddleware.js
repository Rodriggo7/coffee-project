import cors from 'cors';
import config from '../config/config.js';

const parseOrigins = (corsOrigin) => {
    if (!corsOrigin || corsOrigin === '*') {
        return '*';
    }
    const origins = corsOrigin
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
    return origins.length === 1 ? origins[0] : origins;
};

export const corsMiddleware = cors({
    origin: parseOrigins(config.corsOrigin),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    credentials: false
});
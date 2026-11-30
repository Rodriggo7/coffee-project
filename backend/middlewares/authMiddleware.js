import jwt from 'jsonwebtoken';
import config from '../config/config.js';

export const authenticate = (req, res, next) => {
    // 1. Buscamos el token en el header "Authorization"
    const authHeader = req.headers.authorization;
    
    // Formato esperado: "Bearer <token_aqui>"
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ msg: "No autorizado. Falta el token." });
    }

    const token = authHeader.split(' ')[1]; // Tomamos solo la parte del código

    try {
        // 2. Verificamos que sea válido con nuestra firma secreta
        const decoded = jwt.verify(token, config.jwtKey);
        
        // 3. Guardamos los datos del usuario en la petición (req.user)
        // Así los controladores sabrán quién es el usuario
        req.user = decoded;
        
        next(); // Dejamos pasar a la siguiente puerta
    } catch {
        res.status(401).json({ msg: "Token no válido o expirado." });
    }
};
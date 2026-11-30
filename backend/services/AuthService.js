import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import config from '../config/config.js';

class AuthService {

    toSafeUser(userDoc) {
        const userObj = userDoc.toObject();
        delete userObj.password;
        return userObj;
    }

    async register(userData) {
        const { name, email, password, phone } = userData || {};

        if (!name || !email || !password) {
            throw new Error('Faltan campos obligatorios: name, email y password');
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Validar si ya existe
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) throw new Error('El email ya está registrado');

        // Encriptar contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Crear usuario siempre con rol cliente (evita escalada de privilegios)
        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            phone: phone ? String(phone).trim() : '',
            role: 'client',
            points: 0,
            level: 'amigo',
            isActive: true
        });

        return {
            token: this.generateToken(newUser),
            user: this.toSafeUser(newUser)
        };
    }

    async login(email, password) {
        if (!email || !password) {
            throw new Error('Credenciales inválidas');
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });
        if (!user || !user.isActive) throw new Error('Credenciales inválidas');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new Error('Credenciales inválidas');

        return {
            token: this.generateToken(user),
            user: this.toSafeUser(user)
        };
    }

    generateToken(user) {
        // El token incluye ID y Rol para usar en los middlewares después
        return jwt.sign(
            { id: user._id, role: user.role },
            config.jwtKey,
            { expiresIn: '30d' }
        );
    }
}

export default new AuthService();
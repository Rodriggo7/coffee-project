import User from '../models/User.js';
import bcrypt from 'bcrypt';

class UserService {

    // Obtener todos (activos) sin password
    async getAll() {
        return await User.find({ isActive: true }).select('-password');
    }

    // Obtener uno por ID sin password
    async getById(id) {
        return await User.findById(id).select('-password');
    }

    // Crear usuario desde panel admin
    async create({ name, email, password, phone, role, isActive }) {
        if (!name || !email || !password) {
            throw new Error('Faltan campos obligatorios: name, email y password');
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            throw new Error('El email ya está registrado');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const created = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            phone: phone ? String(phone).trim() : '',
            role: role === 'admin' ? 'admin' : 'client',
            isActive: isActive !== undefined ? Boolean(isActive) : true,
            points: 0,
            level: 'amigo'
        });

        const safeUser = created.toObject();
        delete safeUser.password;
        return safeUser;
    }

    // Actualizar datos permitidos
    async update(id, data) {
        return await User.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        }).select('-password');
    }

    // Desactivar usuario
    async delete(id) {
        return await User.findByIdAndUpdate(id, { isActive: false }, { new: true }).select('-password');
    }
}

export default new UserService();
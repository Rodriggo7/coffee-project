import UserService from '../services/UserServices.js';

class UserController {

    async getAll(req, res) {
        try {
            const users = await UserService.getAll();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async create(req, res) {
        try {
            const { name, email, password, phone, role, isActive, status } = req.body;
            const resolvedIsActive =
                isActive !== undefined
                    ? Boolean(isActive)
                    : status !== undefined
                        ? status === 'active'
                        : true;

            const user = await UserService.create({
                name,
                email,
                password,
                phone,
                role,
                isActive: resolvedIsActive
            });

            res.status(201).json({
                msg: "Usuario creado con éxito",
                user
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getById(req, res) {
        try {
            const { id } = req.params;
            const user = await UserService.getById(id);

            if (!user) {
                return res.status(404).json({ msg: "Usuario no encontrado" });
            }

            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;
            const { name, email, phone, role, isActive, status } = req.body;

            const updateData = {};
            if (name !== undefined) updateData.name = String(name).trim();
            if (email !== undefined) updateData.email = String(email).trim().toLowerCase();
            if (phone !== undefined) updateData.phone = String(phone).trim();
            if (role !== undefined && ['admin', 'client'].includes(role)) {
                updateData.role = role;
            }
            if (isActive !== undefined) {
                updateData.isActive = Boolean(isActive);
            } else if (status !== undefined) {
                updateData.isActive = status === 'active';
            }

            const updatedUser = await UserService.update(id, updateData);

            if (!updatedUser) {
                return res.status(404).json({ msg: "Usuario no encontrado" });
            }

            res.status(200).json({
                msg: "Usuario actualizado",
                user: updatedUser
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;
            const deletedUser = await UserService.delete(id);

            if (!deletedUser) {
                return res.status(404).json({ msg: "Usuario no encontrado" });
            }

            res.status(200).json({ msg: "Usuario desactivado correctamente" });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default new UserController();
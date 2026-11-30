import AuthService from '../services/AuthService.js';

class AuthController {

    // POST /api/auth/register
    async register(req, res) {
        try {
            const { token, user } = await AuthService.register(req.body);

            res.status(201).json({
                msg: "Usuario registrado con éxito",
                token,
                user
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // POST /api/auth/login
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const { token, user } = await AuthService.login(email, password);

            res.status(200).json({
                msg: "Login exitoso",
                token,
                user
            });
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    }
}

export default new AuthController();
export const isAdmin = (req, res, next) => {
    // req.user ya existe porque el authMiddleware lo puso ahí
    if (req.user && req.user.role === 'admin') {
        next(); // Es admin, pase por favor
    } else {
        res.status(403).json({ msg: "Acceso denegado: Se requieren permisos de Administrador." });
    }
};
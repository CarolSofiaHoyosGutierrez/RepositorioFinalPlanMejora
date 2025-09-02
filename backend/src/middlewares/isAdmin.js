// src/middlewares/isAdmin.js

module.exports = (req, res, next) => {
  try {
    // Verificamos que el usuario venga en el request (ya autenticado por authMiddleware)
    if (!req.usuario) {
      return res.status(401).json({ message: "Usuario no autenticado" });
    }

    // Comprobamos que el rol sea admin
    if (req.usuario.rol !== "admin") {
      return res.status(403).json({ message: "Acceso denegado: Solo administradores" });
    }

    // Todo correcto, seguimos con la siguiente función o ruta
    next();
  } catch (error) {
    console.error("❌ Error en isAdmin middleware:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

import { verifyToken } from "../utils/auth.js";

export const authenticate = (req, res, next) => {
  try {
    // Obtener el token del encabezado de autorización
    const token = req.headers.authorization?.split(" ")[1];

    // Verificar si el token fue proporcionado
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token no proporcionado",
      });
    }

    // Verificar si el token es válido
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Token inválido o expirado",
      });
    }

    // Adjuntar la información del usuario al request
    req.user = decoded;
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error de autenticación",
    });
  }
};

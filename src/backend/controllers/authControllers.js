// src/backend/controllers/authControllers.js
import jwt from "jsonwebtoken";
import { authServices } from "../services/authServices.js";

function generateToken(id, email) {
  const secret = process.env.JWT_SECRET || "default_secret";
  const expiresIn = process.env.JWT_EXPIRES_IN || "3h";
  return jwt.sign({ id, email }, secret, { expiresIn });
}

export const authControllers = {
  // Registro
  async register(req, res) {
    try {
      const { email, name, password } = req.body;
      const result = await authServices.register({ email, name, password });

      res.status(201).json({
        success: true,
        message: "Usuario registrado exitosamente",
        data: result,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  // Login tradicional
  async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await authServices.login({ email, password });

      res.status(200).json({
        success: true,
        message: "Inicio de sesion existoso",
        data: result,
      });
    } catch (error) {
      if (error.message == "Email no encontrado") {
        res.status(400).json({
          success: false,
          message: error.message,
        });
      }
      if (error.message == "Contraseña incorrecta") {
        res.status(400).json({
          success: false,
          message: error.message,
        });
      }
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  },

  // Google callback — firma CORRECTA con req y res
  async googleCallBack(req, res) {
    try {
      // Passport pone el usuario en req.user si la autenticación fue exitosa
      const user = req.user;

      if (!user) {
        return res.redirect(
          `http://localhost:5173/login-error?message=${encodeURIComponent(
            "No user from Google"
          )}`
        );
      }

      const token = generateToken(user.id, user.email);

      // Redirigimos al frontend con el token en query (nota la / en login-success)
      return res.redirect(
        `http://localhost:5173/login-success?token=${encodeURIComponent(token)}`
      );
    } catch (error) {
      return res.redirect(
        `http://localhost:5173/login-error?message=${encodeURIComponent(
          error.message
        )}`
      );
    }
  },
};


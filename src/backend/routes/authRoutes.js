import express from "express";
import passport from "passport";
import { authControllers } from "../controllers/authControllers.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     BearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrar nuevo usuario
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: angelito@gmail.com
 *               name:
 *                 type: string
 *                 example: Angelito
 *               password:
 *                 type: string
 *                 example: abc123
 *     responses:
 *       201:
 *         description: Usuario registrado exitosamente
 *       400:
 *         description: Datos enviados incorrectos
 *       500:
 *         description: Error interno del servidor
 */
router.post("/register", authControllers.register);


/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesion del usuario
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: angelito@gmail.com
 *               password:
 *                 type: string
 *                 example: abc123
 *     responses:
 *       200:
 *         description: incio de sesio exitoso
 *       401:
 *         description: credenciales invalidas
 *       500:
 *         description: error interno del servidor
 */

router.post("/login", authControllers.login);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account" // <- esto fuerza que aparezca la lista de cuentas
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:5173/login-error",
  }),
  authControllers.googleCallBack
);

export default router;


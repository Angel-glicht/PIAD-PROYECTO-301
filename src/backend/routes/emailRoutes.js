import express from "express";
import { registerUser } from "../controllers/emailControllers.js";

const router = express.Router();

/**
 * @swagger
 * /api/email/register:
 *   post:
 *     summary: Registrar usuario y enviar email
 *     tags: [EMAIL]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: angelgonzalesyt18@gmail.com
 *               name:
 *                 type: string
 *                 example: Angel Gonzales
 *     responses:
 *       200:
 *         description: Email enviado correctamente
 *       500:
 *         description: Error del servicio al enviar email
 */

router.post("/register", registerUser);

export default router;

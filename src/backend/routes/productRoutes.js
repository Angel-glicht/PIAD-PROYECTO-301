import express from "express";
import { productControllers } from "../controllers/productControllers.js";

const router = express.Router();

/**
 * @swagger
 * /api/products/category/{category}:
 *   get:
 *     summary: Obtener productos por categoría
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema:
 *           type: string
 *           example: Ropa
 *     responses:
 *       200:
 *         description: Lista de productos filtrados por categoría
 *       404:
 *         description: No se encontraron productos para esta categoría
 *       500:
 *         description: Error en el servidor
 */
router.get("/category/:category", productControllers.getProductsByCategory);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Crear un nuevo producto
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Camiseta Básica"
 *               description:
 *                 type: string
 *                 example: "Una camiseta cómoda y casual."
 *               price:
 *                 type: number
 *                 example: 29.99
 *               category:
 *                 type: string
 *                 example: "Ropa"
 *               imageUrl:
 *                 type: string
 *                 example: "https://example.com/camiseta.jpg"
 *     responses:
 *       201:
 *         description: Producto creado exitosamente
 *       400:
 *         description: Error en los datos del producto
 *       500:
 *         description: Error en el servidor
 */
router.post("/products", productControllers.createProduct);  // Ruta para crear productos

export default router;


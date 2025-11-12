import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const productControllers = {
  // Función para obtener productos por categoría
  async getProductsByCategory(req, res) {
    const { category } = req.params;
    
    try {
      const products = await prisma.product.findMany({
        where: {
          category: category, // Filtrar por categoría
        },
      });

      if (products.length === 0) {
        return res.status(404).json({
          success: false,
          message: `No se encontraron productos en la categoría ${category}`,
        });
      }

      return res.status(200).json({
        success: true,
        data: products,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Error al obtener productos: ${error.message}`,
      });
    }
  },

  // Función para crear un nuevo producto
  async createProduct(req, res) {
    const { name, description, price, category, imageUrl } = req.body;
    
    try {
      const newProduct = await prisma.product.create({
        data: {
          name,
          description,
          price,
          category,
          imageUrl,
        },
      });

      return res.status(201).json({
        success: true,
        data: newProduct,
        message: "Producto creado exitosamente",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: `Error al crear producto: ${error.message}`,
      });
    }
  },
};

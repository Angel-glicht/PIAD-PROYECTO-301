// src/backend/services/userServices.js
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const userServices = {
  // Obtener todos los usuarios
  async getAllUsers() {
    try {
      return await prisma.user.findMany();
    } catch (error) {
      throw new Error('Error al obtener usuarios: ' + error.message);
    }
  },

  // Crear usuario
  async createUser(data) {
    try {
      const { email, name } = data;
      return await prisma.user.create({
        data: { email, name },
      });
    } catch (error) {
      throw new Error('Error al crear usuario: ' + error.message);
    }
  },

  // Actualizar usuario
  async updateUser(id, data) {
    try {
      return await prisma.user.update({
        where: { id: parseInt(id) },
        data: data,
      });
    } catch (error) {
      throw new Error('Error al actualizar usuario: ' + error.message);
    }
  },

  // Eliminar usuario
  async deleteUser(id) {
    try {
      // Verificar si existe el usuario
      const user = await prisma.user.findUnique({
        where: { id: parseInt(id) },
      });

      if (!user) return null;

      await prisma.user.delete({
        where: { id: parseInt(id) },
      });

      return user;
    } catch (error) {
      throw new Error('Error al eliminar usuario: ' + error.message);
    }
  },
};


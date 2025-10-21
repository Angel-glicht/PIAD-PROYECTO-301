import { userServices } from "../services/userServices.js";

export const userController = {
  // Obtener todos los usuarios
  async getUsers(req, res) {
    try {
      const users = await userServices.getAllUsers();
      res.status(200).json({
        success: true,
        data: users,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  // Crear un nuevo usuario
  async createUser(req, res) {
    try {
      const { email, name } = req.body;

      // Validación básica
      if (!email || !name) {
        return res.status(400).json({
          success: false,
          message: "Email y nombre son obligatorios",
        });
      }

      const newUser = await userServices.createUser({ email, name });

      res.status(201).json({
        success: true,
        data: newUser,
        message: "Usuario creado correctamente",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  },

  async updateUser (req, res){
      try{
        const {id} = req.params;
        const updateData = req.body;

        const updateUser = await userServices.updateUser(id, updateData);

        res.status(200).json({
          success:true,
          data:updateUser,
          message: 'Usuario actualizado correctamente'
        });

      }catch(error){
          res.status(500).json({
        success: false,
        message: error.message
      });
      }
  }
}

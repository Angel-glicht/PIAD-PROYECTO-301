import { authServices } from "../services/authServices.js";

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

  //google callback
  //Google Callback
  async googleCallBack() {
    try {
      const user = req.user;
      const token = generateToken(user.id, user.email);
      res.redirect(`http://localhost:5173login-success?token=${token}`); //Vista de frontend exitoso
    } catch (error) {
      res.redirect(`http://localhost:5173/login-error?message=${error.message}`); //Vista de frontend si falla
    }
  },
};

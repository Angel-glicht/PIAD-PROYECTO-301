// src/backend/index.js
import "dotenv/config"; // <- CARGA .env INMEDIATAMENTE (debe ser la primera línea)
import express from "express";
import cors from "cors";
import passport from "passport";
import "./config/passport.js";
import session from "express-session";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.js";
import userRoutes from "./routes/userRoutes.js";
import emailRoutes from "./routes/emailRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";  // Asegúrate de importar las rutas de productos

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Ruta principal
app.get("/", (req, res) => {
  res.json({ message: "API corriendo correctamente" });
});

// Rutas
app.use("/api/users", userRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);  // Asegúrate de usar la ruta para productos

// Documentación Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo exitosamente en el puerto ${PORT}`);
});




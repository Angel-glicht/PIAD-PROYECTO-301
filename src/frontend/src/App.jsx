import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import LoginSuccess from "./pages/LoginSuccess";
import ProductsPage from "./pages/ProductsPage";  // Asegúrate de importar la página de productos
import CartPage from "./pages/CartPage";  // Importa la página del carrito

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-success" element={<LoginSuccess />} />
        <Route path="/category/:category" element={<ProductsPage />} />  {/* Ruta para los productos filtrados por categoría */}
        <Route path="/cart" element={<CartPage />} />  {/* Ruta para el carrito de compras */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;






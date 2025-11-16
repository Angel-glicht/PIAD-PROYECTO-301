// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import LoginSuccess from "./pages/LoginSuccess";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage"; // Asegúrate de importar tu página de carrito
import CheckoutPage from "./pages/CheckoutPage"; // Importamos la página de checkout

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-success" element={<LoginSuccess />} />
        <Route path="/category/:category" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} /> {/* Agregamos la ruta de checkout */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;







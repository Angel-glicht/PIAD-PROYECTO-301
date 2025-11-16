import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Importa las imágenes
import camisetaHombre from "../assets/images/camiseta-hombre.jpg";
import ropaAlgodonBlanco from "../assets/images/ropa-algodon-blanco.jpg";
import shortCrossfire from "../assets/images/short-crossfire.jpg";
import ropaAlgodonVerde from "../assets/images/ropa-algodon-verde.jpg";
import ropaPUretroMarron from "../assets/images/ropa-pu-marron.jpg";
import setRopaRoja from "../assets/images/set-ropa-roja.jpg";
import shortCambiaColor from "../assets/images/short-cambia-color.jpg";
import poloKids from "../assets/images/polo-kids.jpg";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  // Cargar los productos del carrito desde localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCart); // Establece los productos del carrito
  }, []);

  // Eliminar un producto del carrito
  const removeFromCart = (productToRemove) => {
    const updatedCart = cartItems.filter(
      (product) => product.id !== productToRemove.id
    );
    setCartItems(updatedCart); // Actualiza el estado
    localStorage.setItem("cartItems", JSON.stringify(updatedCart)); // Guarda el carrito actualizado en localStorage
  };

  // Función para asignar una imagen según el producto
  const getImageUrl = (product) => {
    switch (product.name) {
      case "Camiseta Hombre Universitario":
        return camisetaHombre;
      case "Ropa de algodón para hombres - Blanco":
        return ropaAlgodonBlanco;
      case "Ropa de algodón corta para mujeres - Verde":
        return ropaAlgodonVerde;
      case "Ropa de PU retro para hombres - Marrón":
        return ropaPUretroMarron;
      case "Set Conjunto de Ropa Rojo 3 Piezas 4 Años":
        return setRopaRoja;
      case "Short Para Hombre Crossfire Submersible Plomo":
        return shortCrossfire;
      case "Short Chameleon Mágico Cambia Color Tela Sensible Temperatura":
        return shortCambiaColor;
      case "Polo Kids Manga Corta":
        return poloKids;
      default:
        return "/images/default-product.jpg"; // Imagen por defecto si no coincide
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-center mb-6">
          Mi Carrito de Compras
        </h1>

        {/* Si el carrito está vacío */}
        {cartItems.length === 0 ? (
          <div className="text-center text-lg text-gray-700">
            Tu carrito está vacío.{" "}
            <Link to="/" className="text-blue-500">
              Ve a comprar productos
            </Link>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Mostrar los productos en el carrito */}
              {cartItems.map((product) => (
                <div
                  key={product.id}
                  className="bg-white p-6 rounded-xl shadow-md flex flex-col"
                >
                  <img
                    src={getImageUrl(product)} // Llamamos a la función que asigna la imagen
                    alt={product.name}
                    className="w-full h-32 object-contain mb-4 rounded-lg" // Ajuste de imagen (cambia h-32 a cualquier tamaño que prefieras)
                  />
                  <h2 className="text-xl font-semibold text-center mb-2">
                    {product.name}
                  </h2>
                  <p className="text-gray-700 text-center mt-2 mb-2">
                    {product.description}
                  </p>
                  <p className="text-orange-500 mt-4 text-center">
                    S/ {product.price}
                  </p>
                  <div className="flex-grow" />{" "}
                  {/* Esto empuja el botón al fondo */}
                  <button
                    className="w-full py-2 bg-red-500 text-white mt-4 rounded-xl hover:bg-red-600"
                    onClick={() => removeFromCart(product)} // Eliminar producto
                  >
                    Eliminar
                  </button>
                </div>
              ))}
            </div>
            {/* Resumen del carrito */}
            // src/pages/CartPage.jsx
            <div className="mt-6 flex justify-between items-center">
              <p className="font-semibold text-lg">
                Total: S/{" "}
                {cartItems.reduce((total, product) => total + product.price, 0)}
              </p>
              <Link
                to="/checkout" // Redirige a la página de checkout
                className="py-2 px-4 bg-green-500 text-white rounded-xl hover:bg-green-600"
              >
                Proceder a la compra
              </Link>
            </div>
          </div>
        )}

        {/* Enlace para volver a la categoría de productos */}
        <div className="mt-6 text-center">
          <Link
            to="/category/Ropa" // O la categoría que prefieras
            className="text-blue-500 hover:text-blue-700"
          >
            Volver a Ropa
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CartPage;

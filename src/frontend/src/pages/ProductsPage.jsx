import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Importa las imágenes
import camisetaHombre from '../assets/images/camiseta-hombre.jpg';
import ropaAlgodonBlanco from '../assets/images/ropa-algodon-blanco.jpg';
import shortCrossfire from '../assets/images/short-crossfire.jpg';
import ropaAlgodonVerde from '../assets/images/ropa-algodon-verde.jpg';
import ropaPUretroMarron from '../assets/images/ropa-pu-marron.jpg';
import setRopaRoja from '../assets/images/set-ropa-roja.jpg';
import shortCambiaColor from '../assets/images/short-cambia-color.jpg';
import poloKids from '../assets/images/polo-kids.jpg';

function ProductsPage() {
  const { category } = useParams();  // Obtenemos la categoría de la URL
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/products/category/${category}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Error al obtener los productos");
        }

        setProducts(data.data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProducts();
  }, [category]);  // La categoría cambia cuando el usuario navega a una nueva categoría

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
        return "/images/default-product.jpg";  // Imagen por defecto si no coincide
    }
  };

  // Función para manejar el "Agregar al carrito"
  const handleAddToCart = (product) => {
    // Verificar si el usuario está logueado
    const token = localStorage.getItem("authToken");

    if (!token) {
      // Si no está logueado, redirigir al login
      alert("Debes iniciar sesión para agregar productos al carrito.");
      navigate("/login"); // Redirigir al login
      return;
    }

    // Si el usuario está logueado, agregar el producto al carrito (almacenarlo en localStorage)
    const cart = JSON.parse(localStorage.getItem("cartItems")) || [];
    cart.push(product);
    localStorage.setItem("cartItems", JSON.stringify(cart)); // Guardar carrito en localStorage

    alert("Producto agregado al carrito!");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-center mb-6">
          Productos en la categoría: {category}
        </h1>

        {error && <p className="text-center text-red-500">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-6 rounded-xl shadow-md flex flex-col h-full">
              <img
                src={getImageUrl(product)}  // Llamamos a la función que asigna la imagen
                alt={product.name}
                className="w-full h-48 object-cover mb-4 rounded-lg"  // Ajuste de imagen
              />
              <h2 className="text-xl font-semibold text-center mb-2">{product.name}</h2>
              <p className="text-gray-700 text-center mt-2 mb-2">{product.description}</p>
              <p className="text-orange-500 mt-4 text-center">S/ {product.price}</p>
              <div className="flex-grow" />  {/* Esto empuja el botón al fondo */}
              <button
                className="w-full py-2 bg-orange-500 text-white mt-4 rounded-xl hover:bg-orange-600"
                onClick={() => handleAddToCart(product)} // Llamar a la función cuando se haga clic
              >
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;






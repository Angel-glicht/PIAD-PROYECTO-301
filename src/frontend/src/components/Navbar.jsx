import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation(); // Obtener la ubicación actual
  const [category, setCategory] = useState("Categorías"); // Estado para manejar la selección de la categoría
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Estado para saber si el usuario está logueado
  const [cartItems, setCartItems] = useState(0); // Estado para manejar la cantidad de productos en el carrito

  // Función para manejar el clic en la categoría
  const handleCategoryClick = (category) => {
    // Si se selecciona "Categorías" o un valor vacío, no hacer nada
    if (category === "Categorías" || category === "") {
      return;
    }

    // Redirige a la página de productos filtrados por categoría
    navigate(`/category/${category}`);
    setCategory(category); // Actualiza el estado con la categoría seleccionada
  };

  // Verificar si el usuario está logueado
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      setIsLoggedIn(true); // Si el token existe, el usuario está logueado
    } else {
      setIsLoggedIn(false); // Si no, el usuario no está logueado
    }

    // Resetear el valor a "Categorías" al estar en el Home
    if (location.pathname === "/") {
      setCategory("Categorías"); // Restablecer a "Categorías" cuando el usuario regresa al Home
    }

    // Cargar los elementos en el carrito desde localStorage
    const savedCart = JSON.parse(localStorage.getItem("cartItems"));
    setCartItems(savedCart ? savedCart.length : 0); // Asignar la cantidad de productos en el carrito
  }, [location]);

  // Función para manejar el cierre de sesión
  const handleLogout = () => {
    localStorage.removeItem("authToken"); // Eliminar el token de localStorage
    setIsLoggedIn(false); // Actualizar el estado de sesión
    navigate("/login"); // Redirigir al login
  };

  return (
    <nav className="bg-[#d9c86c] flex justify-between items-center px-8 py-3 shadow-md font-[Quicksand]">
      {/* Logo + Categorías */}
      <div className="flex items-center gap-2">
        {/* Envolvemos el logo con <Link> para redirigir al inicio */}
        <Link to="/" className="font-bold text-lg text-gray-800">
          LOVEL SHOP
        </Link>
        <select
          className="bg-white text-gray-700 border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none"
          value={category}  // El valor actual se maneja a través del estado
          onChange={(e) => handleCategoryClick(e.target.value)}  // Al cambiar la categoría, redirige
        >
          <option value="Categorías">Categorías</option> {/* No hace nada si se selecciona "Categorías" */}
          <option value="Ropa">Ropa</option>
          <option value="Tecnología">Tecnología</option>
          <option value="Hogar">Hogar</option>
        </select>
      </div>

      {/* Buscador */}
      <div className="flex-1 flex justify-center">
        <input
          type="text"
          placeholder="🔍 Buscar productos"
          className="w-1/2 px-3 py-2 rounded-md border border-gray-300 focus:outline-none"
        />
      </div>

      {/* Enlaces */}
      <div className="flex items-center gap-6 text-sm font-medium">
        {isLoggedIn ? (
          <>
            <span className="text-gray-700">Bienvenido</span>
            <button
              onClick={handleLogout}
              className="text-gray-700 hover:text-red-600"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/login" className="hover:text-gray-700">
            Hola, inicia sesión
          </Link>
        )}

        {/* Carrito de compras */}
        <Link to="/cart" className="hover:text-gray-700 flex items-center">
          <span className="text-sm font-medium">Mis compras 🛒</span>
          {cartItems > 0 && (
            <span className="ml-2 text-xs bg-red-500 text-white rounded-full px-2 py-1">
              {cartItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;






// src/components/Navbar.jsx
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-[#d9c86c] flex justify-between items-center px-8 py-3 shadow-md font-[Quicksand]">
      {/* Logo + Categoríass */}
      <div className="flex items-center gap-2">
        <span className="font-bold text-lg text-gray-800">LOVEL SHOP</span>
        <select className="bg-white text-gray-700 border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none">
          <option>Categorías</option>
          <option>Ropa</option>
          <option>Tecnología</option>
          <option>Hogar</option>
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
        <Link to="/login" className="hover:text-gray-700">
          Hola, inicia sesión
        </Link>
        <Link to="/cart" className="hover:text-gray-700">
          Mis compras 🛒
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

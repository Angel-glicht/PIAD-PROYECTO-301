import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("authToken");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setToken(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-100 to-white flex flex-col items-center justify-center px-6 py-10">
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-8 text-center border border-orange-200">
        <h1 className="text-3xl font-extrabold text-orange-600 mb-6">
          🛍️ Bienvenido a LOVE SHOP 🛍️
        </h1>

        {token && (
          <button
            onClick={handleLogout}
            className="mb-4 w-full py-3 text-white font-semibold bg-orange-500 rounded-xl hover:bg-orange-600 transition-all shadow-md"
          >
            Cerrar sesión
          </button>
        )}

        {token ? (
          <div>
            <p className="text-green-600 text-lg font-medium mb-4">
              ✅ Has iniciado sesión exitosamente
            </p>
            <div className="mt-4 bg-orange-50 p-4 rounded-xl border border-orange-200">
              <h2 className="text-orange-700 font-bold text-lg mb-2">
                Productos destacados
              </h2>
              <p className="text-gray-600 text-sm">
                Pronto podrás explorar nuestras ofertas exclusivas.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-red-600 text-lg font-medium mb-6">
              ⚠️ Parece que no has iniciado sesión
            </p>
            <Link
              to="/login"
              className="inline-block w-full py-3 text-center bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-all shadow-md"
            >
              Ir a la página de login
            </Link>
          </div>
        )}

        <p className="text-orange-600 mt-8 italic">
          Descubre los mejores productos al mejor precio 🛒
        </p>
      </div>
    </div>
  );
}

export default Home;

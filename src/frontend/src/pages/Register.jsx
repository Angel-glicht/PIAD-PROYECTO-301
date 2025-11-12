import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error al registrar el usuario");
      }

      localStorage.setItem("authToken", data.data.token);
      navigate("/login-success");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-100 to-white flex flex-col items-center justify-center px-6 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-orange-200">
        <h1 className="text-3xl font-extrabold text-center text-orange-600 mb-2">
          🧡 Bienvenido a LOVE SHOP
        </h1>
        <p className="text-center text-gray-600 mb-6 text-sm">
          Crea tu cuenta para continuar con tus compras
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nombre */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 text-left"
            >
              Nombre
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-orange-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              placeholder="Tu nombre"
            />
          </div>

          {/* Correo Electrónico */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 text-left"
            >
              Correo Electrónico
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-orange-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              placeholder="ejemplo@correo.com"
            />
          </div>

          {/* Contraseña */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 text-left"
            >
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-orange-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              placeholder="••••••••"
            />
          </div>

          {/* Mensaje de error */}
          {error && <p className="text-sm text-center text-red-500">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 text-white font-semibold bg-orange-500 rounded-xl hover:bg-orange-600 transition-all shadow-md"
          >
            Crear Cuenta
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-sm text-gray-500">O</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Botón para autenticación con Google */}
        <div className="text-center">
          <a
            className="inline-block w-full py-3 text-white font-semibold bg-gray-800 rounded-xl hover:bg-orange-600 transition-all shadow-md"
            href={import.meta.env.VITE_GOOGLE_AUTH_URL}
          >
            Crear cuenta con Google
          </a>
        </div>

        {/* Enlace para iniciar sesión */}
        <p className="text-sm text-center text-gray-600 mt-6">
          ¿Ya tienes una cuenta?{" "}
          <Link
            to="/login"
            className="font-semibold text-orange-500 hover:underline"
          >
            Inicia sesión
          </Link>
        </p>

        <p className="text-orange-600 mt-6 italic text-center">
          🛒 Accede y disfruta de ofertas exclusivas
        </p>
      </div>
    </div>
  );
}

export default Register;


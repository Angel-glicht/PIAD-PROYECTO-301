import { useEffect, useState } from "react";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";

function LoginSuccess() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Intentar leer token desde searchParams (react-router)
    const tokenFromParams = searchParams.get("token");

    // También soportamos token en location.search por si viene directo en la URL
    const params = new URLSearchParams(location.search);
    const tokenFromLocation = params.get("token");

    // También comprobamos localStorage como fallback
    const tokenFromStorage = localStorage.getItem("authToken");

    const receivedToken = tokenFromParams || tokenFromLocation || tokenFromStorage || null;

    if (receivedToken) {
      console.log("Token recibido y guardado:", receivedToken);
      localStorage.setItem("authToken", receivedToken);
      setToken(receivedToken);
    } else {
      console.error("No se recibió ningún token. Redirigiendo a /login");
    }

    setLoading(false);

    // Redirigir al home en unos segundos (o inmediatamente si no hay token)
    const timeout = setTimeout(() => {
      if (receivedToken) {
        navigate("/", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }
    }, 3000);

    return () => clearTimeout(timeout);
  }, [location.search, navigate, searchParams]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p>Verificando autenticación...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-xl shadow-md text-center w-full max-w-lg">
        {token ? (
          <>
            <h1 className="text-2xl font-bold mb-4 text-green-600">
              ¡Inicio de Sesión Exitoso!
            </h1>
            <p className="mb-6 text-gray-700">Has sido autenticado correctamente.</p>
            <p className="text-xs text-gray-500 break-all">
              <strong>Token:</strong> {token}
            </p>
            <p className="mt-4 text-sm text-gray-600">Serás redirigido en unos segundos...</p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold mb-4 text-red-600">Error de Autenticación</h1>
            <p className="mb-6 text-gray-700">
              No se pudo obtener el token. Por favor, intenta iniciar sesión de nuevo.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default LoginSuccess;

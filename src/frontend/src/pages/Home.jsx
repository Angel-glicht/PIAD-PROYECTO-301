import { useState, useEffect } from "react";
import supermercadoImg from "../assets/images/herramientas.png";
import herramientasImg from "../assets/images/salud.png";
import saludImg from "../assets/images/supermercado.png";

function Home() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("authToken");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#fff8f6] flex flex-col items-center font-[Quicksand]">
      {/* 🔹 Sección Bienvenida */}
      <section className="w-full max-w-5xl mt-12 text-center">
        <div className="bg-[#e3e6ac] rounded-2xl py-6 px-8 shadow-md inline-block">
          <h1 className="text-3xl font-bold text-gray-800 italic">
            Bienvenido
          </h1>
          <p className="text-gray-600 italic mt-1">
            Descubre productos increíbles
          </p>
        </div>
      </section>

      {/* 🔹 Sección Tecnología */}
      <section className="mt-10 text-center">
        <h2 className="text-gray-800 italic font-semibold text-lg mb-6">
          LO MEJOR EN TECNOLOGÍA
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {["CELULARES", "SMARTWATCHS", "CÓMPUTO", "VIDEOJUEGOS", "SILLAS GAMER"].map(
            (item) => (
              <button
                key={item}
                className="px-6 py-2 border border-black rounded-full text-sm font-semibold italic hover:bg-[#f6f6c9] transition"
              >
                {item}
              </button>
            )
          )}
        </div>
      </section>

      {/* 🔹 Sección Imágenes principales */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mb-16">
        {[supermercadoImg, herramientasImg, saludImg].map((img, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <img
              src={img}
              alt={`imagen-${index}`}
              className="object-cover w-full h-48 sm:h-56 md:h-60 lg:h-64"
            />
          </div>
        ))}
      </section>

      {/* 🔹 Pie de página / cookies */}
      <footer className="text-center text-xs text-gray-600 border-t border-gray-300 py-4 w-full">
        <p>
          Usamos cookies para mejorar tu experiencia. Revisa nuestras políticas
          de privacidad y de cookies.
        </p>
        <button className="mt-2 bg-gray-700 text-white px-4 py-1 rounded-full text-xs hover:bg-gray-800 transition">
          Aceptar
        </button>
      </footer>
    </div>
  );
}

export default Home;


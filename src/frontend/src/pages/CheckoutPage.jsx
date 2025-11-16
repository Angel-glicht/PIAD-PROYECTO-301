// src/pages/CheckoutPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Manejar el envío del formulario de compra
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!address || !paymentMethod) {
      setError("Por favor, completa todos los campos.");
      return;
    }

    // Guardamos la orden o la enviamos al backend
    // Aquí puedes agregar la lógica para procesar la compra, como una llamada API

    alert("Compra realizada con éxito!");
    navigate("/"); // Regresar al inicio después de la compra
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="container mx-auto px-6">
        <h1 className="text-3xl font-bold text-center mb-6">Formulario de Compra</h1>

        {error && <p className="text-red-500">{error}</p>}

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Dirección de Envío</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Ingresa tu dirección"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Método de Pago</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Selecciona un método de pago</option>
              <option value="creditCard">Tarjeta de Crédito</option>
              <option value="paypal">PayPal</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            Proceder a la compra
          </button>
        </form>
      </div>
    </div>
  );
}

export default CheckoutPage;

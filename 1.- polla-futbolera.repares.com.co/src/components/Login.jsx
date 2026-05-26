import React, { useState } from "react";
import { UserCircle } from "lucide-react";
import axios from "axios";
import banner from "../../public/banner.png";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const Login = ({ onLogin }) => {
  const [cedula, setCedula] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/login.php`, { cedula });

      if (response.data.success) {
        onLogin(response.data.user);
      } else {
        setError(response.data.message || "Error al ingresar");
      }
    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor. Intente más tarde.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-Sky-500 p-4">
      <div className="p-8 rounded-xl shadow-lg shadow-gray-300">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="">
            <img
              src={banner}
              alt="Banner"
              className="w-[600px] h-auto mb-4 rounded-lg"
            />
          </div>
          <div className="">
            <input
              type="text"
              id="cedula"
              value={cedula}
              onChange={(e) => setCedula(e.target.value)}
              placeholder="Ingresa tu Cédula o NIT"
              required
              autoComplete="off"
              disabled={loading}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
             text-gray-900 placeholder-gray-700 text-center
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
             disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed
             transition duration-200 ease-in-out"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "VERIFICANDO..." : "INGRESAR AHORA"}
          </button>
        </form>

        {error && (
          <p
            className="error-msg text-center"
            style={{
              color: "var(--error-color)",
              marginTop: "1rem",
              fontWeight: "bold",
            }}
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;

// src/pages/Login.jsx
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState(""); // estado para el mensaje

  useEffect(() => {
    const msg = localStorage.getItem("logoutMessage");
    if (msg) {
      setMensaje(msg);
      localStorage.removeItem("logoutMessage"); // limpiar para que no se quede siempre
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/usuarios/login", { email, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/usuarios";
    } catch (error) {
      setMensaje(error.response?.data?.mensaje || "❌ Error en login");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Iniciar Sesión</h2>

      {/* mensaje dinámico */}
      {mensaje && (
        <p style={{ color: "red", fontWeight: "bold" }}>{mensaje}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Contraseña: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Entrar</button>
      </form>
    </div>
  );
}

export default Login;

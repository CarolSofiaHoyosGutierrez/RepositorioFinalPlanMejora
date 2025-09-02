// src/components/UsuariosList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const UsuariosList = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState(""); // para mensajes de error
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const res = await API.get("/usuarios");
        setUsuarios(res.data);
      } catch (err) {
        if (err.response?.status === 401) {
          // Token expirado o inválido
          localStorage.setItem(
            "logoutMessage",
            "⚠️ Tu sesión expiró. Por favor inicia sesión nuevamente."
          );
          localStorage.removeItem("token");
          navigate("/"); // redirige a login
        } else {
          // Otros errores
          setError("❌ Error al obtener usuarios");
          console.error(err.response?.data || err.message);
        }
      }
    };

    fetchUsuarios();
  }, [navigate]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de Usuarios</h2>

      {error && (
        <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>
      )}

      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>
            {u.nombre} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsuariosList;

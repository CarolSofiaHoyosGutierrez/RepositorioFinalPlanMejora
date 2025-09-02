// src/components/Header.jsx
import React, { useState, useContext } from "react";
import { Link } from 'react-router-dom';
import "./Header.css";
import logo1 from "../assets/logo1.png";
import { AuthContext } from '../contexts/AuthContext';
import ModalLogin from "../components/ModalLogin";
import ModalRegister from "../components/ModalRegister";

const Header = ({ onLoginClick, onRegisterClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="header-wrapper">
      <div className="header-full">
        <div className="help-bar">
          ¿Necesitas ayuda? 📞 Contáctanos aquí
        </div>
        <div className="header-main">
          <Link to="/" className="header-logo">
            <img src={logo1} alt="Logo empresa" className="header-logo-img" />
          </Link>

          {/* Botón hamburguesa */}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          {/* Menú de navegación */}
          <nav className={`header-nav ${menuOpen ? "open" : ""}`}>
            {/*<Link to="/">Inicio</Link>*/}

          {!user && (
            <>
            <Link to="#" onClick={onRegisterClick}>Registro</Link>
            <Link to="#" onClick={onLoginClick}>Login</Link>
            </>
          )}

          {user && (
              <>
                {/* Links visibles para cualquier usuario autenticado */}

                {/* Link sólo para admin */}
                {user.rol === "admin" && <Link to="/admin-panel">Inicio</Link>}
                {/*user.rol === "admin" && <Link to="/admin-libros-panel">Admin Libros</Link>*/}
                {user.rol === "lector" && <Link to="/lector-dashboard">Inicio</Link>}
                {/*user.rol === "lector" && <Link to="/lector-panel">User Panel</Link>*/}

                {/* Mostrar nombre y logout */}
                <span className="header-username">Hola, {user.nombre}</span>
                <button className="btn-cerrar-sesion" onClick={() => logout()}>
  Cerrar sesión
</button>

              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

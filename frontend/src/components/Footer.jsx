import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h4>Biblioteca Virtual</h4>
            <p>Tu espacio de lectura y conocimiento.</p>
          </div>

          <div className="footer-section">
            <h4>Enlaces</h4>
            <ul>
              <li><a href="/">Inicio</a></li>
              <li><a href="/login">Login</a></li>
              <li><a href="/usuarios">Usuarios</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contacto</h4>
            <p>📞 +57 300 000 0000</p>
            <p>✉️ contacto@biblioteca.com</p>
          </div>
        </div>
      </footer>

      {/* Espacio debajo del footer */}
      <div className="footer-space">
        <p></p>
      </div>
    </>
  );
};

export default Footer;

// src/pages/Home.jsx
import React from "react";
import chicoLibro from "../assets/banner.png";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <img src={chicoLibro} alt="Chico con libro" />
      <div className="home-content">
        <h1>Bienvenido a la Biblioteca Virtual</h1>
        <p>Explora nuestros recursos digitales y encuentra libros fácilmente.</p>
        <a href="/usuarios">Ver Usuarios</a>
      </div>
    </div>
  );
};

export default Home;

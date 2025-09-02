import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { People, Book, Gear, BarChart } from "react-bootstrap-icons";
import API from "../services/api";
import "./AdminDashboard.css";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsuario = async () => {
      try {
        const res = await API.get("/usuarios/perfil");
        setUsuario(res.data);

        if (res.data.rol !== "admin") {
          localStorage.setItem(
            "logoutMessage",
            "⛔ No tienes permisos para acceder a esta sección."
          );
          navigate("/");
        }
      } catch (err) {
        console.error(err);
        navigate("/");
      }
    };
    fetchUsuario();
  }, [navigate]);

  if (!usuario) return <p className="text-center mt-5">Cargando...</p>;

  return (
    <Container className="admin-dashboard-container">
      <h1 className="dashboard-title">Panel de Administrador</h1>

      <Row className="mt-4 g-4 justify-content-center"> {/* 🔹 CAMBIO: justify-content-center */}
        <Col md={3} sm={6} className="d-flex justify-content-center"> {/* 🔹 CAMBIO: centra cada card */}
          <Card className="dashboard-card bg-dark text-white text-center shadow-lg">
            <Card.Body>
              <People size={50} className="mb-3" />
              <Card.Title>Usuarios</Card.Title>
              <Card.Text>Gestiona todos los usuarios</Card.Text>
              <Button variant="success" className="dashboard-btn" onClick={() => navigate("/admin-usuarios")}>Ver Usuarios</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="d-flex justify-content-center"> {/* 🔹 CAMBIO */}
          <Card className="dashboard-card bg-dark text-white text-center shadow-lg">
            <Card.Body>
              <Book size={50} className="mb-3" />
              <Card.Title>Libros</Card.Title>
              <Card.Text>Administra el catálogo de libros</Card.Text>
              <Button 
                variant="success" 
                className="dashboard-btn" 
                onClick={() => navigate("/admin-libros-panel")}
              >
                Ver Libros
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6} className="d-flex justify-content-center"> {/* 🔹 CAMBIO */}
          <Card className="dashboard-card bg-dark text-white text-center shadow-lg">
            <Card.Body>
              <BarChart size={50} className="mb-3" />
              <Card.Title>Reportes</Card.Title>
              <Card.Text>Revisa estadísticas y métricas</Card.Text>
              <Button variant="success" className="dashboard-btn" onClick={() => navigate("/reporte-prestamos")}>Ver Reportes</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;

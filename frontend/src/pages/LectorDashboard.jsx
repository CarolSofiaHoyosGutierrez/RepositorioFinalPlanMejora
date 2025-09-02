import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Book, ClockHistory, CheckCircle, BoxArrowRight } from "react-bootstrap-icons";
import API from "../services/api";
import "./LectorDashboard.css";

const LectorDashboard = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [prestamosActivos, setPrestamosActivos] = useState([]);
  const [historial, setHistorial] = useState([]);

  // Simulación de datos (puedes conectarlo a tu backend)
  useEffect(() => {
    // Cargar datos de usuario autenticado
    const user = JSON.parse(localStorage.getItem("user")) || { nombre: "Lector Invitado" };
    setUsuario(user);

    // Llamadas a backend simuladas
    setPrestamosActivos([
      { id: 1, titulo: "El Quijote", fecha: "2025-08-01", estado: "Activo" },
      { id: 2, titulo: "Cien años de soledad", fecha: "2025-08-15", estado: "Activo" }
    ]);

    setHistorial([
      { id: 3, titulo: "La Odisea", fecha: "2025-07-10", estado: "Devuelto" },
      { id: 4, titulo: "Crimen y Castigo", fecha: "2025-06-20", estado: "Devuelto" }
    ]);
  }, []);

  return (
    <Container fluid className="lector-dashboard">
      <Row className="mb-4">
        <Col>
          <h1 className="dashboard-title">
            Bienvenido, <span>{usuario?.nombre}</span>
          </h1>
          <p className="dashboard-subtitle">Tu espacio personal en la Biblioteca Virtual</p>
        </Col>
      </Row>

      {/* Atajos rápidos */}
      <Row className="mb-4">
        <Col md={4}>
          <Card className="dashboard-card">
            <Card.Body>
              <Book className="dashboard-icon" />
              <Card.Title>Catálogo</Card.Title>
              <Card.Text>Explora todos los libros disponibles.</Card.Text>
              <Button href="/lector-panel" className="dashboard-btn">Ver catálogo</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="dashboard-card">
            <Card.Body>
              <ClockHistory className="dashboard-icon" />
              <Card.Title>Préstamos Activos</Card.Title>
              <Card.Text>Revisa tus préstamos en curso.</Card.Text>
              <Button className="dashboard-btn" onClick={() => navigate("/prestamos-usuarios")}>Ver préstamos</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="dashboard-card">
            <Card.Body>
              <CheckCircle className="dashboard-icon" />
              <Card.Title>Historial</Card.Title>
              <Card.Text>Consulta tus préstamos anteriores.</Card.Text>
              <Button className="dashboard-btn" onClick={() => navigate("/historial-usuarios")}>Ver historial</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
};

export default LectorDashboard;

import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { PlusCircle, List, Pencil, Book, CheckCircle, XCircle, ExclamationTriangle, SlashCircle } from "react-bootstrap-icons";
import LibroFormModal from "./LibroFormModal";
import LibrosListado from "./LibrosListado";
import "./admin-libros.css";
import API from "../../services/api";

const AdminLibrosPanel = () => {
  const [showModal, setShowModal] = useState(false);
  const [editLibro, setEditLibro] = useState(null);
  const [viewListado, setViewListado] = useState({ show: false, filtro: null });
  const [libros, setLibros] = useState([]);

  // ✅ Traer libros desde backend
  const fetchLibros = async () => {
    try {
      const res = await API.get("/libros");
      setLibros(res.data);
    } catch (err) {
      console.error("Error al obtener libros:", err);
      setLibros([]);
    }
  };

  useEffect(() => {
    fetchLibros();
  }, []);

   // 🔹 CAMBIO: función para obtener libro por ID antes de editar
  const fetchLibroById = async (id) => {
    try {
      const res = await API.get(`/libros/${id}`);
      return res.data;
    } catch (err) {
      console.error("Error al obtener libro:", err);
    }
  };

  const handleCrear = () => {
    setEditLibro(null);
    setShowModal(true);
  };

  const handleEditar = async (libro) => {
    const libroActualizado = await fetchLibroById(libro.id);
    setEditLibro(libroActualizado);
    setShowModal(true);
  };

  const abrirListado = (filtro) => {
    if (viewListado.show && viewListado.filtro === filtro) {
      setViewListado({ show: false, filtro: null });
    } else {
      setViewListado({ show: true, filtro });
    }
  };

  // 🔹 CAMBIO: función para eliminar libro
  const onEliminar = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar este libro?")) return;

    try {
      await API.delete(`/libros/${id}`); // DELETE /:id
      fetchLibros(); // refresca listado
    } catch (err) {
      console.error("Error al eliminar libro:", err);
    }
  };

  const cards = [
    { icon: <PlusCircle size={50} color="#00CC00" />, title: "Crear Libro", text: "Agregar un nuevo libro al catálogo", action: handleCrear },
    { icon: <List size={50} color="#00CC00" />, title: "Ver Listado", text: "Explorar todos los libros registrados", action: () => abrirListado(null) },
    { icon: <Pencil size={50} color="#00CC00" />, title: "Editar Libro", text: "Selecciona un libro del listado para modificarlo", action: () => abrirListado(null) },
    { icon: <CheckCircle size={50} color="#00CC00" />, title: "Disponibles", text: "Ver libros actualmente disponibles", action: () => abrirListado("Disponible") },
    { icon: <XCircle size={50} color="#00CC00" />, title: "Prestados", text: "Ver libros que están prestados", action: () => abrirListado("Prestado") },
    { icon: <ExclamationTriangle size={50} color="#00CC00" />, title: "Dañados", text: "Ver libros que están dañados", action: () => abrirListado("Dañado") },
    { icon: <SlashCircle size={50} color="#00CC00" />, title: "Baja", text: "Ver libros dados de baja", action: () => abrirListado("Baja") },
    { icon: <Book size={50} color="#00CC00" />, title: "Variados", text: "Ver libros con estado variado", action: () => abrirListado("Variado") },
  ];

  return (
    <Container fluid className="admin-libros-container">
      <Row className="mb-4 text-center">
        <Col>
          <h2 className="admin-title"><Book className="me-2" /> Panel de Administración de Libros</h2>
          <p className="admin-subtitle">Bienvenido al dashboard de tu biblioteca virtual</p>
        </Col>
      </Row>

      <Row className="mb-5 justify-content-center">
        {cards.map((btn, idx) => (
          <Col key={idx} xs={12} md={6} lg={3} className="mb-4">
            <Card className="text-center action-card h-100">
              <Card.Body className="d-flex flex-column align-items-center justify-content-between">
                <div>{btn.icon}</div>
                <div>
                  <Card.Title className="mt-3">{btn.title}</Card.Title>
                  <Card.Text>{btn.text}</Card.Text>
                </div>
                <Button variant="success" onClick={btn.action} className="fw-bold mt-2">
                  {btn.title.includes("Ver") || btn.title === "Disponibles" ? "Ver" : "Acceder"}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {viewListado.show && (
        <Row className="mt-4 mb-5">
          <Col>
            <LibrosListado libros={libros} filtro={viewListado.filtro} onEditar={handleEditar} onEliminar={onEliminar}/>
          </Col>
        </Row>
      )}

      <LibroFormModal show={showModal} handleClose={() => setShowModal(false)} libroEditar={editLibro} refrescar={fetchLibros}/>
    </Container>
  );
};

export default AdminLibrosPanel;

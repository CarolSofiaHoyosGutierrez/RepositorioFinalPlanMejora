import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Form, InputGroup } from "react-bootstrap";
import { Book, Search } from "react-bootstrap-icons";
import API from "../services/api";

const UsuarioPanel = () => {
  const [libros, setLibros] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [autorFiltro, setAutorFiltro] = useState("Todos");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todos");

  // ⚡ Cargar libros
  const fetchLibros = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/libros", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLibros(res.data); // ahora incluye prestadoPorUsuario
    } catch (err) {
      console.error(err);
      setLibros([]);
    }
  };

  useEffect(() => {
    fetchLibros();
  }, []);

  // Listas únicas de autores y categorías
  const autores = ["Todos", ...new Set(libros.map(l => l.autor))];
  const categorias = ["Todos", ...new Set(libros.map(l => l.categoria))];

  // Filtrar libros
  const librosFiltrados = libros.filter(libro => {
    const autorOk = autorFiltro === "Todos" || libro.autor === autorFiltro;
    const categoriaOk = categoriaFiltro === "Todos" || libro.categoria === categoriaFiltro;
    const busquedaOk =
      libro.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      libro.autor.toLowerCase().includes(busqueda.toLowerCase());
    return autorOk && categoriaOk && busquedaOk;
  });

  // ⚡ Préstamo y devolución
  const prestarLibro = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await API.post(`/prestamos/${id}/prestar`, {}, { headers: { Authorization: `Bearer ${token}` } });
      alert("Préstamo realizado con éxito!");
      fetchLibros();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error al solicitar préstamo");
    }
  };

  const devolverLibro = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await API.post(`/prestamos/${id}/devolver`, {}, { headers: { Authorization: `Bearer ${token}` } });
      alert("Libro devuelto con éxito!");
      fetchLibros();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error al devolver libro");
    }
  };

  return (
    <Container className="mt-4">
      {/* 🔍 Buscador y filtros */}
      <Row className="mb-4 text-center">
        <Col>
          <h2>Catálogo de Libros 📚</h2>
          <p>Consulta y filtra por autor o categoría</p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={4} className="mb-2">
          <InputGroup>
            <InputGroup.Text><Search /></InputGroup.Text>
            <Form.Control
              placeholder="Buscar por título o autor"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
            />
          </InputGroup>
        </Col>

        <Col md={4} className="mb-2">
          <Form.Select value={autorFiltro} onChange={e => setAutorFiltro(e.target.value)}>
            {autores.map(a => <option key={a}>{a}</option>)}
          </Form.Select>
        </Col>

        <Col md={4} className="mb-2">
          <Form.Select value={categoriaFiltro} onChange={e => setCategoriaFiltro(e.target.value)}>
            {categorias.map(c => <option key={c}>{c}</option>)}
          </Form.Select>
        </Col>
      </Row>

      {/* 📚 Listado */}
      <Row>
        {librosFiltrados.length > 0 ? (
          librosFiltrados.map(libro => (
            <Col key={libro.id} xs={12} md={6} lg={4} className="mb-4">
              <Card className="shadow-sm h-100 border-0">
                <Card.Body>
                  <Card.Title><Book className="me-2" /> {libro.titulo}</Card.Title>
                  <Card.Text>
                    <strong>Autor:</strong> {libro.autor}<br />
                    <strong>Categoría:</strong> {libro.categoria}<br />
                    <strong>Disponibilidad:</strong>{" "}
                    {libro.cantidadDisponible > 0 ? (
                      <span className="text-success">{libro.cantidadDisponible} disponibles</span>
                    ) : (
                      <span className="text-danger">No disponible</span>
                    )}
                  </Card.Text>

                  {/* ✅ Botones según estado */}
                  {!libro.prestadoPorUsuario && libro.cantidadDisponible > 0 && (
                    <Button variant="success" className="me-2" onClick={() => prestarLibro(libro.id)}>
                      Solicitar Préstamo
                    </Button>
                  )}
                  {libro.prestadoPorUsuario && (
                    <Button variant="secondary" onClick={() => devolverLibro(libro.id)}>
                      Devolver
                    </Button>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <p className="text-center">No hay libros que coincidan con tu búsqueda o filtros.</p>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default UsuarioPanel;

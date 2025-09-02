import { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import API from "../../services/api";

const LibroFormModal = ({ show, handleClose, libroEditar, refrescar }) => {
  // Campos principales
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [categoria, setCategoria] = useState("");
  const [cantidad, setCantidad] = useState(0);

  // Campos adicionales para edición
  const [cantidadDisponible, setCantidadDisponible] = useState(0);
  const [cantidadPrestado, setCantidadPrestado] = useState(0);
  const [cantidadDañado, setCantidadDañado] = useState(0);
  const [cantidadBaja, setCantidadBaja] = useState(0);

  // ✅ Resetear formulario al abrir modal
  useEffect(() => {
    if (libroEditar) {
      // EDITAR → llenar todos los campos
      setTitulo(libroEditar.titulo || "");
      setAutor(libroEditar.autor || "");
      setIsbn(libroEditar.isbn || "");
      setCategoria(libroEditar.categoria || "");
      setCantidad(libroEditar.cantidad || 0);
      setCantidadDisponible(libroEditar.cantidadDisponible || 0);
      setCantidadPrestado(libroEditar.cantidadPrestado || 0);
      setCantidadDañado(libroEditar.cantidadDañado || 0);
      setCantidadBaja(libroEditar.cantidadBaja || 0);
    } else {
      // CREAR → limpiar solo campos básicos
      setTitulo("");
      setAutor("");
      setIsbn("");
      setCategoria("");
      setCantidad(0);
      setCantidadDisponible(0);
      setCantidadPrestado(0);
      setCantidadDañado(0);
      setCantidadBaja(0);
    }
  }, [libroEditar, show]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (libroEditar) {
        // EDITAR
        await API.put(`/libros/${libroEditar.id}`, {
          titulo,
          autor,
          isbn,
          categoria,
          cantidad: Number(cantidad),
          cantidadDisponible: Number(cantidadDisponible),
          cantidadPrestado: Number(cantidadPrestado),
          cantidadDañado: Number(cantidadDañado),
          cantidadBaja: Number(cantidadBaja)
        });
      } else {
        // CREAR → solo campos básicos
        await API.post("/libros", {
          titulo,
          autor,
          isbn,
          categoria,
          cantidad: Number(cantidad),
          cantidadDisponible: Number(cantidad) // al crear, disponible = cantidad
        });
      }

      refrescar?.(); // refresca listado
      handleClose();
    } catch (err) {
      console.error("Error al guardar libro:", err);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{libroEditar ? "✏️ Editar Libro" : "➕ Registrar Libro"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Título</Form.Label>
            <Form.Control value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Título" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Autor</Form.Label>
            <Form.Control value={autor} onChange={e => setAutor(e.target.value)} placeholder="Autor" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>ISBN</Form.Label>
            <Form.Control value={isbn} onChange={e => setIsbn(e.target.value)} placeholder="ISBN" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Categoría</Form.Label>
            <Form.Control value={categoria} onChange={e => setCategoria(e.target.value)} placeholder="Categoría" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Cantidad</Form.Label>
            <Form.Control type="number" value={cantidad} onChange={e => setCantidad(e.target.value)} />
          </Form.Group>

          {/* SOLO mostrar campos adicionales si estamos editando */}
          {libroEditar && (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Cantidad Disponible</Form.Label>
                <Form.Control type="number" value={cantidadDisponible} onChange={e => setCantidadDisponible(e.target.value)} />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Cantidad Prestado</Form.Label>
                <Form.Control type="number" value={cantidadPrestado} onChange={e => setCantidadPrestado(e.target.value)} />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Cantidad Dañado</Form.Label>
                <Form.Control type="number" value={cantidadDañado} onChange={e => setCantidadDañado(e.target.value)} />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Cantidad Baja</Form.Label>
                <Form.Control type="number" value={cantidadBaja} onChange={e => setCantidadBaja(e.target.value)} />
              </Form.Group>
            </>
          )}

          <Button type="submit" variant="success">
            {libroEditar ? "Actualizar Libro" : "Guardar Libro"}
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default LibroFormModal;

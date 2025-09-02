import { useEffect, useState } from "react";
import { Container, Table, Alert } from "react-bootstrap";
import API from "../services/api";
import "./PrestamosStyle.css"; // mismo CSS compartido

const HistorialPrestamos = () => {
  const [prestamos, setPrestamos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPrestamos = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await API.get("/prestamos"); // endpoint directo de usuario
      setPrestamos(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => { fetchPrestamos(); }, []);

  if (loading) return <p className="text-center mt-5">Cargando historial...</p>;

  return (
    <Container className="mt-4 prestamos-container">
      <h2 className="text-center mb-4 titulo">Historial de Préstamos 📖</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      {prestamos.length === 0 ? (
        <p className="text-center mensaje">Aún no has realizado préstamos.</p>
      ) : (
        <Table striped bordered hover responsive className="tabla-prestamos">
          <thead>
            <tr>
              <th>Libro</th>
              <th>Autor</th>
              <th>Categoría</th>
              <th>Estado</th>
              <th>Fecha Préstamo</th>
              <th>Fecha Vencimiento</th>
              <th>Fecha Devolución</th>
            </tr>
          </thead>
          <tbody>
            {prestamos.map((p) => (
              <tr key={p.id}>
                <td>{p.Libro?.titulo || "Desconocido"}</td>
                <td>{p.Libro?.autor || "-"}</td>
                <td>{p.Libro?.categoria || "-"}</td>
                <td>{p.estado}</td>
                <td>{new Date(p.fechaPrestamo).toLocaleDateString()}</td>
                <td>{p.fechaVencimiento ? new Date(p.fechaVencimiento).toLocaleDateString() : "-"}</td>
                <td>{p.fechaDevolucion ? new Date(p.fechaDevolucion).toLocaleDateString() : "-"}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default HistorialPrestamos;

import { useEffect, useState } from "react";
import { Container, Table, Alert } from "react-bootstrap";
import API from "../services/api";
import "./PrestamosStyle.css"; // <-- nuestro CSS moderno

const PrestamosActivos = () => {
  const [prestamos, setPrestamos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPrestamos = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await API.get("/prestamos"); // endpoint directo de usuario
      const activos = res.data.filter(p => p.estado === "Activo");
      setPrestamos(activos);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  useEffect(() => { fetchPrestamos(); }, []);

  if (loading) return <p className="text-center mt-5">Cargando préstamos...</p>;

  return (
    <Container className="mt-4 prestamos-container">
      <h2 className="text-center mb-4 titulo">Mis Préstamos Activos 📚</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      {prestamos.length === 0 ? (
        <p className="text-center mensaje">No tienes préstamos activos.</p>
      ) : (
        <Table striped bordered hover responsive className="tabla-prestamos">
          <thead>
            <tr>
              <th>Libro</th>
              <th>Autor</th>
              <th>Categoría</th>
              <th>Fecha Préstamo</th>
              <th>Fecha Vencimiento</th>
            </tr>
          </thead>
          <tbody>
            {prestamos.map((p) => (
              <tr key={p.id}>
                <td>{p.Libro?.titulo || "Desconocido"}</td>
                <td>{p.Libro?.autor || "-"}</td>
                <td>{p.Libro?.categoria || "-"}</td>
                <td>{new Date(p.fechaPrestamo).toLocaleDateString()}</td>
                <td>{new Date(p.fechaVencimiento).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default PrestamosActivos;

import React, { useEffect, useState } from "react";
import { Container, Table, Alert, Form } from "react-bootstrap";
import API from "../services/api";
import "./AdminUsuarios.css"; // archivo CSS externo

const AdminUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filtro, setFiltro] = useState("");

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await API.get("/usuarios/usuarios-admin");
      setUsuarios(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error al obtener usuarios:", err);
      setError(err.response?.data?.mensaje || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // Filtrar usuarios por nombre o email
  const usuariosFiltrados = usuarios.filter((u) =>
    u.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    u.email.toLowerCase().includes(filtro.toLowerCase())
  );

  if (loading) return <p className="loading-text">Cargando usuarios...</p>;

  return (
    <Container className="admin-container">
      <h2 className="admin-title">Listado de Usuarios</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form className="mb-3">
        <Form.Control
          type="text"
          placeholder="Filtrar por nombre o email..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="filtro-input"
        />
      </Form>

      {usuariosFiltrados.length === 0 ? (
        <p className="text-center no-users">No hay usuarios registrados.</p>
      ) : (
        <Table striped bordered hover responsive className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Creado</th>
              <th>Actualizado</th>
            </tr>
          </thead>
          <tbody>
            {usuariosFiltrados.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.id}</td>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
                <td>{usuario.rol}</td>
                <td>{new Date(usuario.createdAt).toLocaleString()}</td>
                <td>{new Date(usuario.updatedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default AdminUsuarios;

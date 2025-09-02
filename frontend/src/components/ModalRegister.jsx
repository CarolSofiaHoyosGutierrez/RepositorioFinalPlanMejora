// src/components/ModalRegister.jsx
import { useState } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import API from "../services/api";
import "./ModalStyles.css"; // Reutilizamos los mismos estilos

const ModalRegister = ({ show, handleClose }) => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/usuarios/register", { nombre, email, password });
      setMensaje(res.data.mensaje);
      setNombre("");
      setEmail("");
      setPassword("");
    } catch (error) {
      setMensaje(error.response?.data?.mensaje || "❌ Error desconocido");
    }
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName="custom-modal"
    >
      <Modal.Header closeButton className="modal-header-custom">
        <Modal.Title className="text-white">Registrar Usuario</Modal.Title>
      </Modal.Header>
      <Modal.Body className="modal-body-custom">
        {mensaje && (
          <Alert variant={mensaje.includes("Error") ? "danger" : "success"}>
            {mensaje}
          </Alert>
        )}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="registerNombre">
            <Form.Label className="text-white">Nombre</Form.Label>
            <Form.Control
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre completo"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="registerEmail">
            <Form.Label className="text-white">Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="registerPassword">
            <Form.Label className="text-white">Contraseña</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              required
            />
          </Form.Group>

          <Button variant="success" type="submit" className="w-100 btn-custom">
            Registrar
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default ModalRegister;

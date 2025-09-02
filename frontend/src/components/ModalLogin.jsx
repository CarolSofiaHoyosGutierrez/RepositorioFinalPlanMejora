// src/components/ModalLogin.jsx
import { useState, useContext } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import API from "../services/api";
import { AuthContext } from "../contexts/AuthContext";
import "./ModalStyles.css";

const ModalLogin = ({ show, handleClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Llamamos al backend para login
      const res = await API.post("/usuarios/login", { email, password });

      const token = res.data.token;
      const usuario = res.data.usuario; // datos del usuario (id, nombre, rol)

      if (!token) throw new Error("Token no recibido");

      // Guardamos token en localStorage (opcional, AuthProvider también lo hace)
      localStorage.setItem("token", token);

      // Usamos contexto para loguear y redirigir según rol
      login(token, usuario);

      // Cerramos el modal
      handleClose();

    } catch (error) {
      console.error(error);
      setMensaje(error.response?.data?.mensaje || "❌ Error al iniciar sesión");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered dialogClassName="custom-modal">
      <Modal.Header closeButton className="modal-header-custom">
        <Modal.Title className="text-white">Iniciar Sesión</Modal.Title>
      </Modal.Header>
      <Modal.Body className="modal-body-custom">
        {mensaje && <Alert variant="danger">{mensaje}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="loginEmail">
            <Form.Label className="text-white">Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="loginPassword">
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
            Entrar
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default ModalLogin;

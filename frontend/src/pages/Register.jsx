// frontend/src/pages/Register.jsx
import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState(''); // Para mostrar mensajes de éxito o error

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:5000/api/usuarios/register', {
        nombre,
        email,
        password,
      });

      setMensaje(res.data.mensaje);
      setNombre('');
      setEmail('');
      setPassword('');
    } catch (error) {
      // Mostrar mensaje amigable si el correo ya existe
      setMensaje(error.response?.data?.mensaje || 'Error desconocido');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Registrar Usuario</h2>

      {mensaje && (
        <div style={{ 
          marginBottom: '15px', 
          padding: '10px', 
          backgroundColor: mensaje.includes('Error') ? '#f8d7da' : '#d4edda', 
          color: mensaje.includes('Error') ? '#721c24' : '#155724', 
          borderRadius: '5px' 
        }}>
          {mensaje}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Nombre:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', borderRadius: '4px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', borderRadius: '4px' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', borderRadius: '4px' }}
          />
        </div>

        <button type="submit" style={{ padding: '10px 20px', borderRadius: '5px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
          Registrar
        </button>
      </form>
    </div>
  );
};

export default Register;

// src/contexts/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      try {
        const res = await API.get('/usuarios/perfil');
        setUser(res.data);
      } catch (err) {
        console.warn('Token inválido o perfil no disponible', err);
        localStorage.removeItem('token');
        setUser(null);
      }
    };
    init();
  }, []);

  const login = (token, usuarioData) => {
    // token: string, usuarioData: {id,nombre,email,rol,...} opcional
    localStorage.setItem('token', token);
    if (usuarioData) {
      setUser(usuarioData);
      // redirigir según rol:
      if (usuarioData.rol === 'admin') navigate('/admin-panel');
      else navigate('/lector-dashboard');
    } else {
      // fallback: intentar obtener perfil
      API.get('/usuarios/perfil')
        .then((r) => {
          setUser(r.data);
          if (r.data.rol === 'admin') navigate('/admin-panel');
          else navigate('/usuarios');
        })
        .catch(() => {
          navigate('/');
        });
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

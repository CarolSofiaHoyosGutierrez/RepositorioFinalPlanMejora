import axios from 'axios';

// Dirección de tu backend
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Interceptor para agregar token automáticamente
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) 
    config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor para manejar errores de autenticación
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
       const originalRequest = error.config;

       if (!originalRequest.url.includes("/usuarios/login")) {
        // Si el token expira o es inválido
        // Guardamos mensaje antes de redirigir
        localStorage.setItem("logoutMessage", "⚠️ Tu sesión expiró. Por favor inicia sesión nuevamente.");
        localStorage.removeItem("token"); // limpiar token
        window.location.href = "/";  // redirigir
      }
    }
    return Promise.reject(error);
  }
);

export default API;

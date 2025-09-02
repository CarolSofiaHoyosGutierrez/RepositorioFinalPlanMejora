import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import UsuariosList from './components/UsuariosList';
import Login from './pages/Login';
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ModalLogin from "./components/ModalLogin";
import ModalRegister from "./components/ModalRegister";
import AdminLibrosPanel from "./pages/admin-libros/AdminLibrosPanel";
import AdminLibrosListado from "./pages/admin-libros/LibrosListado";
import AdminLibrosFormModal from "./pages/admin-libros/LibroFormModal";
import UsuarioPanel from "./pages/UsuarioPanel";
import LectorDashboard from "./pages/LectorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './contexts/AuthContext';
import ReportePrestamos from './pages/ReportePrestamos';
import AdminUsuarios from './pages/AdminUsuarios';
import PrestamosActivos from './pages/PrestamosActivos';
import HistorialPrestamos from './pages/HistorialPrestamos';

// Función que verifica si hay token
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/" />;
};

// Función que verifica si hay token y rol de admin
const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol");

  if (!token) {
    return <Navigate to="/" />;
  }

  if (rol !== "admin") {
    return <Navigate to="/lector-dashboard" />;
  }

  return children;
};

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  
  return (
    <Router>
      <AuthProvider>
      <Header 
        onLoginClick={() => setShowLogin(true)} 
        onRegisterClick={() => setShowRegister(true)} 
      />
      
      <main className="app-main">
        <div className="app-container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-libros-panel" element={<AdminLibrosPanel />} />
        <Route path="/admin-libros-listado" element={<AdminRoute><AdminLibrosListado /></AdminRoute>} />
        <Route path="/admin-libros-modal" element={<AdminRoute><AdminLibrosFormModal /></AdminRoute>} />
        <Route path="/lector-panel" element={<UsuarioPanel />} />
        <Route path="/lector-dashboard" element={<LectorDashboard />} />
        <Route path="/admin-panel" element={<AdminDashboard />} />
        <Route path="/reporte-prestamos" element={<ReportePrestamos />} />
        <Route path="/admin-usuarios" element={<AdminUsuarios />} />
        <Route path="/prestamos-usuarios" element={<PrestamosActivos />} />
        <Route path="/historial-usuarios" element={<HistorialPrestamos />} />

        {/* Ruta protegida */}
        <Route
          path="/usuarios"
          element={
            <PrivateRoute>
              <UsuariosList />
            </PrivateRoute>
          }
        />
      </Routes>
      </div>
      </main >
      <Footer />
      {/* Modales globales */}
      <ModalLogin show={showLogin} handleClose={() => setShowLogin(false)} />
      <ModalRegister show={showRegister} handleClose={() => setShowRegister(false)} />
      </AuthProvider>
    </Router>
  );
}

export default App;

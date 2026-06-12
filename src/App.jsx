// Componente raiz que define rutas, estado global local y layout protegido de la SPA.
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Productos from './pages/Productos.jsx';
import Categorias from './pages/Categorias.jsx';
import Inventario from './pages/Inventario.jsx';
import Facturacion from './pages/Facturacion.jsx';
import Clientes from './pages/Clientes.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Reportes from './pages/Reportes.jsx';
import {
  categoriasIniciales,
  clientesIniciales,
  productosIniciales,
  usuariosIniciales,
  ventasIniciales,
} from './data/datosIniciales.js';

function App() {
  const navigate = useNavigate();
  const [autenticado, setAutenticado] = useState(false);
  const [sidebarAbierto, setSidebarAbierto] = useState(false);
  const [productos, setProductos] = useState(productosIniciales);
  const [categorias, setCategorias] = useState(categoriasIniciales);
  const [clientes, setClientes] = useState(clientesIniciales);
  const [usuarios, setUsuarios] = useState(usuariosIniciales);
  const [ventas, setVentas] = useState(ventasIniciales);

  const iniciarSesion = () => {
    setAutenticado(true);
    navigate('/dashboard');
  };

  const cerrarSesion = () => {
    setAutenticado(false);
    navigate('/login');
  };

  const Protegida = ({ children }) => {
    if (!autenticado) return <Navigate to="/login" replace />;
    return (
      <div className="app-layout">
        <Sidebar abierto={sidebarAbierto} onNavigate={() => setSidebarAbierto(false)} />
        <div className="layout-content">
          <Navbar onToggleSidebar={() => setSidebarAbierto((valor) => !valor)} onLogout={cerrarSesion} />
          <main className="page-container">{children}</main>
        </div>
      </div>
    );
  };

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={iniciarSesion} />} />
      <Route path="/" element={<Navigate to={autenticado ? '/dashboard' : '/login'} replace />} />
      <Route
        path="/dashboard"
        element={
          <Protegida>
            <Dashboard productos={productos} clientes={clientes} ventas={ventas} />
          </Protegida>
        }
      />
      <Route
        path="/productos"
        element={
          <Protegida>
            <Productos productos={productos} setProductos={setProductos} categorias={categorias} />
          </Protegida>
        }
      />
      <Route
        path="/categorias"
        element={
          <Protegida>
            <Categorias categorias={categorias} setCategorias={setCategorias} />
          </Protegida>
        }
      />
      <Route
        path="/inventario"
        element={
          <Protegida>
            <Inventario productos={productos} />
          </Protegida>
        }
      />
      <Route
        path="/facturacion"
        element={
          <Protegida>
            <Facturacion productos={productos} clientes={clientes} ventas={ventas} setVentas={setVentas} />
          </Protegida>
        }
      />
      <Route
        path="/clientes"
        element={
          <Protegida>
            <Clientes clientes={clientes} setClientes={setClientes} />
          </Protegida>
        }
      />
      <Route
        path="/usuarios"
        element={
          <Protegida>
            <Usuarios usuarios={usuarios} setUsuarios={setUsuarios} />
          </Protegida>
        }
      />
      <Route
        path="/reportes"
        element={
          <Protegida>
            <Reportes productos={productos} ventas={ventas} />
          </Protegida>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

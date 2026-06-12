// Menu lateral principal con navegacion SPA a los modulos del sistema.
import { NavLink } from 'react-router-dom';

const enlaces = [
  { ruta: '/dashboard', texto: 'Dashboard', icono: 'bi-speedometer2' },
  { ruta: '/productos', texto: 'Productos', icono: 'bi-cup-straw' },
  { ruta: '/categorias', texto: 'Categorias', icono: 'bi-tags' },
  { ruta: '/inventario', texto: 'Inventario', icono: 'bi-box-seam' },
  { ruta: '/facturacion', texto: 'Facturacion', icono: 'bi-receipt' },
  { ruta: '/clientes', texto: 'Clientes', icono: 'bi-people' },
  { ruta: '/usuarios', texto: 'Usuarios', icono: 'bi-person-gear' },
  { ruta: '/reportes', texto: 'Reportes', icono: 'bi-bar-chart' },
];

function Sidebar({ abierto, onNavigate }) {
  return (
    <aside className={`sidebar ${abierto ? 'sidebar-open' : ''}`}>
      <div className="sidebar-title">
        <strong>Frutilado</strong>
        <span>ADSO SENA</span>
      </div>
      <nav>
        {enlaces.map((enlace) => (
          <NavLink key={enlace.ruta} to={enlace.ruta} onClick={onNavigate}>
            <i className={`bi ${enlace.icono}`} aria-hidden="true"></i>
            {enlace.texto}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;

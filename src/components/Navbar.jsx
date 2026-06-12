// Barra superior con identidad de la heladeria y acceso a cierre de sesion.
function Navbar({ onToggleSidebar, onLogout }) {
  return (
    <header className="topbar">
      <button className="btn icon-button d-lg-none" type="button" onClick={onToggleSidebar} aria-label="Abrir menu">
        <i className="bi bi-list" aria-hidden="true"></i>
      </button>
      <div className="brand-block">
        <img src="/frutilado-logo.svg" alt="Logo Frutilado" />
        <div>
          <span>Heladeria Frutilado</span>
          <small>Sistema de facturacion e inventarios</small>
        </div>
      </div>
      <div className="topbar-actions">
        <span className="session-pill">
          <i className="bi bi-person-check" aria-hidden="true"></i>
          Administrador
        </span>
        <button className="btn btn-outline-danger btn-sm" type="button" onClick={onLogout}>
          <i className="bi bi-box-arrow-right me-1" aria-hidden="true"></i>
          Salir
        </button>
      </div>
    </header>
  );
}

export default Navbar;

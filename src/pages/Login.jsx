// Pantalla de autenticacion con validaciones de campos obligatorios.
import { useState } from 'react';
import { autenticarUsuario } from '../services/api.js';

function Login({ onLogin }) {
  const [formulario, setFormulario] = useState({ correo: '', password: '' });
  const [errores, setErrores] = useState({});

  const manejarCambio = (evento) => {
    setFormulario({ ...formulario, [evento.target.name]: evento.target.value });
    setErrores({ ...errores, [evento.target.name]: '' });
  };

  const enviar = (evento) => {
    evento.preventDefault();
    const nuevosErrores = {};
    if (!formulario.correo.trim()) nuevosErrores.correo = 'El correo es obligatorio.';
    if (!formulario.password.trim()) nuevosErrores.password = 'La contrasena es obligatoria.';
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }
    if (!autenticarUsuario(formulario)) {
      setErrores({ general: 'Credenciales invalidas. Use admin@frutilado.com y minimo 4 caracteres.' });
      return;
    }
    onLogin();
  };

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-visual">
          <img src="/frutilado-logo.svg" alt="Frutilado" />
          <h1>Frutilado</h1>
          <p>Facturacion electronica e inventarios para una heladeria organizada, agil y lista para crecer.</p>
        </div>
        <form className="login-form" onSubmit={enviar} noValidate>
          <span className="section-kicker">GA7-220501096-AA4-EV03</span>
          <h2>Inicio de sesion</h2>
          {errores.general && <div className="alert alert-danger">{errores.general}</div>}
          <label className="form-label" htmlFor="correo">Correo</label>
          <input
            className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
            id="correo"
            name="correo"
            type="email"
            value={formulario.correo}
            onChange={manejarCambio}
            placeholder="admin@frutilado.com"
          />
          {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
          <label className="form-label mt-3" htmlFor="password">Contrasena</label>
          <input
            className={`form-control ${errores.password ? 'is-invalid' : ''}`}
            id="password"
            name="password"
            type="password"
            value={formulario.password}
            onChange={manejarCambio}
            placeholder="Ingrese su contrasena"
          />
          {errores.password && <div className="invalid-feedback">{errores.password}</div>}
          <button className="btn btn-frutilado w-100 mt-4" type="submit">
            <i className="bi bi-unlock me-2" aria-hidden="true"></i>
            Ingresar
          </button>
        </form>
      </section>
    </main>
  );
}

export default Login;

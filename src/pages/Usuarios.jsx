// Modulo para administrar usuarios del sistema con roles Administrador y Vendedor.
import { useState } from 'react';
import ModalConfirmacion from '../components/ModalConfirmacion.jsx';
import Tabla from '../components/Tabla.jsx';
import { actualizarRegistro, crearRegistro, eliminarRegistro } from '../services/api.js';

const usuarioVacio = { nombre: '', documento: '', correo: '', rol: 'Vendedor', estado: 'Activo' };

function Usuarios({ usuarios, setUsuarios }) {
  const [formulario, setFormulario] = useState(usuarioVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [usuarioEliminar, setUsuarioEliminar] = useState(null);

  const guardar = (evento) => {
    evento.preventDefault();
    setUsuarios(editandoId ? actualizarRegistro(usuarios, editandoId, formulario) : crearRegistro(usuarios, formulario));
    setFormulario(usuarioVacio);
    setEditandoId(null);
  };

  return (
    <>
      <div className="page-heading">
        <span className="section-kicker">Seguridad</span>
        <h1>Usuarios</h1>
        <p>Controla los accesos del administrador y vendedores del punto de venta.</p>
      </div>
      <section className="module-grid">
        <form className="content-panel form-panel" onSubmit={guardar}>
          <h2>{editandoId ? 'Editar usuario' : 'Crear usuario'}</h2>
          <div className="row g-3">
            <div className="col-md-6"><label className="form-label">Nombre</label><input className="form-control" value={formulario.nombre} onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })} required /></div>
            <div className="col-md-6"><label className="form-label">Documento</label><input className="form-control" value={formulario.documento} onChange={(e) => setFormulario({ ...formulario, documento: e.target.value })} required /></div>
            <div className="col-md-12"><label className="form-label">Correo</label><input className="form-control" type="email" value={formulario.correo} onChange={(e) => setFormulario({ ...formulario, correo: e.target.value })} required /></div>
            <div className="col-md-6"><label className="form-label">Rol</label><select className="form-select" value={formulario.rol} onChange={(e) => setFormulario({ ...formulario, rol: e.target.value })}><option>Administrador</option><option>Vendedor</option></select></div>
            <div className="col-md-6"><label className="form-label">Estado</label><select className="form-select" value={formulario.estado} onChange={(e) => setFormulario({ ...formulario, estado: e.target.value })}><option>Activo</option><option>Inactivo</option></select></div>
          </div>
          <div className="form-actions">
            <button className="btn btn-frutilado" type="submit"><i className="bi bi-save me-2"></i>Guardar</button>
            {editandoId && <button className="btn btn-outline-secondary" type="button" onClick={() => { setFormulario(usuarioVacio); setEditandoId(null); }}>Cancelar</button>}
          </div>
        </form>
        <section className="content-panel">
          <div className="panel-header">
            <h2>Listado de usuarios</h2>
            <span className="badge text-bg-light">{usuarios.length} registros</span>
          </div>
          <Tabla
            columnas={[
              { campo: 'nombre', titulo: 'Nombre' },
              { campo: 'documento', titulo: 'Documento' },
              { campo: 'correo', titulo: 'Correo' },
              { campo: 'rol', titulo: 'Rol' },
              { campo: 'estado', titulo: 'Estado' },
            ]}
            datos={usuarios}
            acciones={(fila) => (
              <>
                <button className="btn btn-sm btn-outline-primary" type="button" onClick={() => { setFormulario(fila); setEditandoId(fila.id); }}><i className="bi bi-pencil"></i></button>
                <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => setUsuarioEliminar(fila)}><i className="bi bi-trash"></i></button>
              </>
            )}
          />
        </section>
      </section>
      <ModalConfirmacion visible={Boolean(usuarioEliminar)} mensaje="¿Esta seguro que desea eliminar este registro?" onCancelar={() => setUsuarioEliminar(null)} onConfirmar={() => { setUsuarios(eliminarRegistro(usuarios, usuarioEliminar.id)); setUsuarioEliminar(null); }} />
    </>
  );
}

export default Usuarios;

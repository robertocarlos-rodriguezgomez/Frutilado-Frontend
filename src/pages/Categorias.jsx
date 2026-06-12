// Modulo independiente para crear, editar y eliminar categorias de productos.
import { useState } from 'react';
import ModalConfirmacion from '../components/ModalConfirmacion.jsx';
import Tabla from '../components/Tabla.jsx';
import { actualizarRegistro, crearRegistro, eliminarRegistro } from '../services/api.js';

const categoriaVacia = { nombre: '', descripcion: '' };

function Categorias({ categorias, setCategorias }) {
  const [formulario, setFormulario] = useState(categoriaVacia);
  const [editandoId, setEditandoId] = useState(null);
  const [categoriaEliminar, setCategoriaEliminar] = useState(null);

  const guardar = (evento) => {
    evento.preventDefault();
    setCategorias(editandoId ? actualizarRegistro(categorias, editandoId, formulario) : crearRegistro(categorias, formulario));
    setFormulario(categoriaVacia);
    setEditandoId(null);
  };

  return (
    <>
      <div className="page-heading">
        <span className="section-kicker">Clasificacion</span>
        <h1>Categorias</h1>
        <p>Organiza los productos por familias comerciales para facilitar ventas y reportes.</p>
      </div>
      <section className="module-grid">
        <form className="content-panel form-panel" onSubmit={guardar}>
          <h2>{editandoId ? 'Editar categoria' : 'Nueva categoria'}</h2>
          <label className="form-label">Nombre</label>
          <input className="form-control" value={formulario.nombre} onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })} required />
          <label className="form-label mt-3">Descripcion</label>
          <textarea className="form-control" rows="4" value={formulario.descripcion} onChange={(e) => setFormulario({ ...formulario, descripcion: e.target.value })} required />
          <div className="form-actions">
            <button className="btn btn-frutilado" type="submit"><i className="bi bi-save me-2"></i>Guardar</button>
            {editandoId && <button className="btn btn-outline-secondary" type="button" onClick={() => { setFormulario(categoriaVacia); setEditandoId(null); }}>Cancelar</button>}
          </div>
        </form>
        <section className="content-panel">
          <div className="panel-header">
            <h2>Listado de categorias</h2>
            <span className="badge text-bg-light">{categorias.length} registros</span>
          </div>
          <Tabla
            columnas={[
              { campo: 'nombre', titulo: 'Nombre' },
              { campo: 'descripcion', titulo: 'Descripcion' },
            ]}
            datos={categorias}
            acciones={(fila) => (
              <>
                <button className="btn btn-sm btn-outline-primary" type="button" onClick={() => { setFormulario(fila); setEditandoId(fila.id); }}><i className="bi bi-pencil"></i></button>
                <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => setCategoriaEliminar(fila)}><i className="bi bi-trash"></i></button>
              </>
            )}
          />
        </section>
      </section>
      <ModalConfirmacion visible={Boolean(categoriaEliminar)} mensaje="Esta accion no se puede deshacer. ¿Desea continuar?" onCancelar={() => setCategoriaEliminar(null)} onConfirmar={() => { setCategorias(eliminarRegistro(categorias, categoriaEliminar.id)); setCategoriaEliminar(null); }} />
    </>
  );
}

export default Categorias;

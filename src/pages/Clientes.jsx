// Modulo CRUD para registrar, editar, consultar y eliminar clientes.
import { useState } from 'react';
import ModalConfirmacion from '../components/ModalConfirmacion.jsx';
import Tabla from '../components/Tabla.jsx';
import { actualizarRegistro, crearRegistro, eliminarRegistro } from '../services/api.js';

const clienteVacio = { nombre: '', documento: '', telefono: '', correo: '' };

function Clientes({ clientes, setClientes }) {
  const [formulario, setFormulario] = useState(clienteVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [clienteEliminar, setClienteEliminar] = useState(null);

  const guardar = (evento) => {
    evento.preventDefault();
    setClientes(editandoId ? actualizarRegistro(clientes, editandoId, formulario) : crearRegistro(clientes, formulario));
    setFormulario(clienteVacio);
    setEditandoId(null);
  };

  return (
    <>
      <div className="page-heading">
        <span className="section-kicker">CRM basico</span>
        <h1>Clientes</h1>
        <p>Gestiona compradores al detal y clientes mayoristas de Frutilado.</p>
      </div>
      <section className="module-grid">
        <form className="content-panel form-panel" onSubmit={guardar}>
          <h2>{editandoId ? 'Editar cliente' : 'Registrar cliente'}</h2>
          {['nombre', 'documento', 'telefono', 'correo'].map((campo) => (
            <div className="mb-3" key={campo}>
              <label className="form-label text-capitalize">{campo}</label>
              <input className="form-control" type={campo === 'correo' ? 'email' : 'text'} value={formulario[campo]} onChange={(e) => setFormulario({ ...formulario, [campo]: e.target.value })} required />
            </div>
          ))}
          <div className="form-actions">
            <button className="btn btn-frutilado" type="submit"><i className="bi bi-save me-2"></i>Guardar</button>
            {editandoId && <button className="btn btn-outline-secondary" type="button" onClick={() => { setFormulario(clienteVacio); setEditandoId(null); }}>Cancelar</button>}
          </div>
        </form>
        <section className="content-panel">
          <div className="panel-header">
            <h2>Listado de clientes</h2>
            <span className="badge text-bg-light">{clientes.length} registros</span>
          </div>
          <Tabla
            columnas={[
              { campo: 'nombre', titulo: 'Nombre' },
              { campo: 'documento', titulo: 'Documento' },
              { campo: 'telefono', titulo: 'Telefono' },
              { campo: 'correo', titulo: 'Correo' },
            ]}
            datos={clientes}
            acciones={(fila) => (
              <>
                <button className="btn btn-sm btn-outline-primary" type="button" onClick={() => { setFormulario(fila); setEditandoId(fila.id); }}><i className="bi bi-pencil"></i></button>
                <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => setClienteEliminar(fila)}><i className="bi bi-trash"></i></button>
              </>
            )}
          />
        </section>
      </section>
      <ModalConfirmacion visible={Boolean(clienteEliminar)} mensaje="¿Esta seguro que desea eliminar este registro?" onCancelar={() => setClienteEliminar(null)} onConfirmar={() => { setClientes(eliminarRegistro(clientes, clienteEliminar.id)); setClienteEliminar(null); }} />
    </>
  );
}

export default Clientes;

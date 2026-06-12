// Componente encargado de registrar, editar, consultar y eliminar productos.
import { useState } from 'react';
import ModalConfirmacion from '../components/ModalConfirmacion.jsx';
import Tabla from '../components/Tabla.jsx';
import { actualizarRegistro, crearRegistro, eliminarRegistro, formatearMoneda } from '../services/api.js';

const productoVacio = { codigo: '', nombre: '', categoria: 'Helados', precio: '', cantidad: '', estado: 'Activo' };

function Productos({ productos, setProductos, categorias }) {
  const [formulario, setFormulario] = useState(productoVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [productoEliminar, setProductoEliminar] = useState(null);

  const guardar = (evento) => {
    evento.preventDefault();
    const datos = { ...formulario, precio: Number(formulario.precio), cantidad: Number(formulario.cantidad) };
    setProductos(editandoId ? actualizarRegistro(productos, editandoId, datos) : crearRegistro(productos, datos));
    setFormulario(productoVacio);
    setEditandoId(null);
  };

  const editar = (producto) => {
    setFormulario(producto);
    setEditandoId(producto.id);
  };

  const confirmarEliminacion = () => {
    setProductos(eliminarRegistro(productos, productoEliminar.id));
    setProductoEliminar(null);
  };

  return (
    <>
      <div className="page-heading">
        <span className="section-kicker">Catalogo</span>
        <h1>Productos</h1>
        <p>Administra helados, malteadas, brownies, bebidas, dulces y ensaladas de frutas.</p>
      </div>
      <section className="module-grid">
        <form className="content-panel form-panel" onSubmit={guardar}>
          <h2>{editandoId ? 'Editar producto' : 'Registrar producto'}</h2>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Codigo</label>
              <input className="form-control" value={formulario.codigo} onChange={(e) => setFormulario({ ...formulario, codigo: e.target.value })} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Nombre</label>
              <input className="form-control" value={formulario.nombre} onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Categoria</label>
              <select className="form-select" value={formulario.categoria} onChange={(e) => setFormulario({ ...formulario, categoria: e.target.value })}>
                {categorias.map((categoria) => <option key={categoria.id}>{categoria.nombre}</option>)}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Estado</label>
              <select className="form-select" value={formulario.estado} onChange={(e) => setFormulario({ ...formulario, estado: e.target.value })}>
                <option>Activo</option>
                <option>Inactivo</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Precio</label>
              <input className="form-control" type="number" min="0" value={formulario.precio} onChange={(e) => setFormulario({ ...formulario, precio: e.target.value })} required />
            </div>
            <div className="col-md-6">
              <label className="form-label">Cantidad</label>
              <input className="form-control" type="number" min="0" value={formulario.cantidad} onChange={(e) => setFormulario({ ...formulario, cantidad: e.target.value })} required />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-frutilado" type="submit"><i className="bi bi-save me-2"></i>Guardar</button>
            {editandoId && <button className="btn btn-outline-secondary" type="button" onClick={() => { setFormulario(productoVacio); setEditandoId(null); }}>Cancelar</button>}
          </div>
        </form>
        <section className="content-panel">
          <div className="panel-header">
            <h2>Listado de productos</h2>
            <span className="badge text-bg-light">{productos.length} registros</span>
          </div>
          <Tabla
            columnas={[
              { campo: 'codigo', titulo: 'Codigo' },
              { campo: 'nombre', titulo: 'Nombre' },
              { campo: 'categoria', titulo: 'Categoria' },
              { campo: 'precio', titulo: 'Precio', render: (fila) => formatearMoneda(fila.precio) },
              { campo: 'cantidad', titulo: 'Cantidad' },
              { campo: 'estado', titulo: 'Estado' },
            ]}
            datos={productos}
            acciones={(fila) => (
              <>
                <button className="btn btn-sm btn-outline-primary" type="button" onClick={() => editar(fila)}><i className="bi bi-pencil"></i></button>
                <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => setProductoEliminar(fila)}><i className="bi bi-trash"></i></button>
              </>
            )}
          />
        </section>
      </section>
      <ModalConfirmacion visible={Boolean(productoEliminar)} mensaje="¿Esta seguro que desea eliminar este registro?" onCancelar={() => setProductoEliminar(null)} onConfirmar={confirmarEliminacion} />
    </>
  );
}

export default Productos;

// Pantalla para generar facturas con cliente, producto, cantidad, valor y total.
import { useMemo, useState } from 'react';
import Tabla from '../components/Tabla.jsx';
import { formatearMoneda } from '../services/api.js';

function Facturacion({ productos, clientes, ventas, setVentas }) {
  const [clienteId, setClienteId] = useState(clientes[0]?.id || '');
  const [productoId, setProductoId] = useState(productos[0]?.id || '');
  const [cantidad, setCantidad] = useState(1);
  const [facturaGenerada, setFacturaGenerada] = useState(null);

  const cliente = useMemo(() => clientes.find((item) => item.id === Number(clienteId)), [clientes, clienteId]);
  const producto = useMemo(() => productos.find((item) => item.id === Number(productoId)), [productos, productoId]);
  const total = Number(cantidad || 0) * Number(producto?.precio || 0);

  const generarFactura = (evento) => {
    evento.preventDefault();
    const nuevaFactura = {
      id: Date.now(),
      factura: `FE-2026-${String(ventas.length + 1).padStart(3, '0')}`,
      cliente: cliente.nombre,
      documento: cliente.documento,
      producto: producto.nombre,
      cantidad: Number(cantidad),
      valor: producto.precio,
      total,
      fecha: new Date().toISOString().slice(0, 10),
    };
    setVentas([...ventas, nuevaFactura]);
    setFacturaGenerada(nuevaFactura);
  };

  return (
    <>
      <div className="page-heading">
        <span className="section-kicker">Venta</span>
        <h1>Facturacion</h1>
        <p>Genera facturas electronicas simuladas para ventas de productos Frutilado.</p>
      </div>
      <section className="billing-grid">
        <form className="content-panel form-panel" onSubmit={generarFactura}>
          <h2>Nueva factura</h2>
          <label className="form-label">Cliente</label>
          <select className="form-select" value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
            {clientes.map((item) => <option key={item.id} value={item.id}>{item.nombre} - {item.documento}</option>)}
          </select>
          <label className="form-label mt-3">Producto</label>
          <select className="form-select" value={productoId} onChange={(e) => setProductoId(e.target.value)}>
            {productos.map((item) => <option key={item.id} value={item.id}>{item.nombre} - {formatearMoneda(item.precio)}</option>)}
          </select>
          <label className="form-label mt-3">Cantidad</label>
          <input className="form-control" type="number" min="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} required />
          <div className="invoice-total">
            <span>Total</span>
            <strong>{formatearMoneda(total)}</strong>
          </div>
          <button className="btn btn-frutilado w-100" type="submit"><i className="bi bi-receipt-cutoff me-2"></i>Generar factura</button>
        </form>
        <section className="content-panel invoice-preview">
          <div className="panel-header">
            <h2>Factura generada</h2>
            <span className="badge text-bg-light">{facturaGenerada?.factura || 'Pendiente'}</span>
          </div>
          {facturaGenerada ? (
            <div className="invoice-card">
              <div><span>Numero</span><strong>{facturaGenerada.factura}</strong></div>
              <div><span>Fecha</span><strong>{facturaGenerada.fecha}</strong></div>
              <div><span>Cliente</span><strong>{facturaGenerada.cliente}</strong></div>
              <div><span>Documento</span><strong>{facturaGenerada.documento}</strong></div>
              <hr />
              <p>{facturaGenerada.producto} x {facturaGenerada.cantidad}</p>
              <h3>{formatearMoneda(facturaGenerada.total)}</h3>
            </div>
          ) : (
            <div className="empty-state"><i className="bi bi-file-earmark-text"></i><p>Complete el formulario para previsualizar la factura.</p></div>
          )}
        </section>
      </section>
      <section className="content-panel mt-4">
        <div className="panel-header">
          <h2>Ventas registradas</h2>
          <span className="badge text-bg-light">{ventas.length} facturas</span>
        </div>
        <Tabla
          columnas={[
            { campo: 'factura', titulo: 'Factura' },
            { campo: 'cliente', titulo: 'Cliente' },
            { campo: 'producto', titulo: 'Producto' },
            { campo: 'cantidad', titulo: 'Cantidad' },
            { campo: 'total', titulo: 'Total', render: (fila) => formatearMoneda(fila.total) },
            { campo: 'fecha', titulo: 'Fecha' },
          ]}
          datos={ventas}
        />
      </section>
    </>
  );
}

export default Facturacion;

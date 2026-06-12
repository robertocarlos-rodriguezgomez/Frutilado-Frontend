// Modulo de reportes con ventas realizadas, productos vendidos y estado de inventario.
import CardResumen from '../components/CardResumen.jsx';
import Tabla from '../components/Tabla.jsx';
import { formatearMoneda, obtenerEstadoInventario } from '../services/api.js';

function Reportes({ productos, ventas }) {
  const totalVentas = ventas.reduce((suma, venta) => suma + venta.total, 0);
  const productosVendidos = ventas.reduce((acumulado, venta) => acumulado + venta.cantidad, 0);
  const productoMasVendido = ventas.reduce((acumulado, venta) => {
    acumulado[venta.producto] = (acumulado[venta.producto] || 0) + venta.cantidad;
    return acumulado;
  }, {});
  const ranking = Object.entries(productoMasVendido)
    .map(([producto, cantidad], id) => ({ id: id + 1, producto, cantidad }))
    .sort((a, b) => b.cantidad - a.cantidad);

  return (
    <>
      <div className="page-heading">
        <span className="section-kicker">Analitica</span>
        <h1>Reportes</h1>
        <p>Consulta ventas realizadas, productos mas vendidos y estado actual del inventario.</p>
      </div>
      <section className="summary-grid">
        <CardResumen titulo="Ventas realizadas" valor={ventas.length} icono="bi-receipt" variante="info" detalle={formatearMoneda(totalVentas)} />
        <CardResumen titulo="Unidades vendidas" valor={productosVendidos} icono="bi-bag-check" variante="success" />
        <CardResumen titulo="Productos mas vendidos" valor={ranking[0]?.producto || 'Sin datos'} icono="bi-trophy" variante="warning" />
      </section>
      <section className="reports-grid">
        <div className="content-panel">
          <div className="panel-header"><h2>Ventas realizadas</h2></div>
          <Tabla
            columnas={[
              { campo: 'factura', titulo: 'Factura' },
              { campo: 'cliente', titulo: 'Cliente' },
              { campo: 'total', titulo: 'Total', render: (fila) => formatearMoneda(fila.total) },
              { campo: 'fecha', titulo: 'Fecha' },
            ]}
            datos={ventas}
          />
        </div>
        <div className="content-panel">
          <div className="panel-header"><h2>Productos mas vendidos</h2></div>
          <Tabla
            columnas={[
              { campo: 'producto', titulo: 'Producto' },
              { campo: 'cantidad', titulo: 'Cantidad vendida' },
            ]}
            datos={ranking}
          />
        </div>
      </section>
      <section className="content-panel mt-4">
        <div className="panel-header"><h2>Estado del inventario</h2></div>
        <Tabla
          columnas={[
            { campo: 'nombre', titulo: 'Producto' },
            { campo: 'cantidad', titulo: 'Cantidad' },
            { campo: 'estado', titulo: 'Estado', render: (fila) => <span className={`status ${obtenerEstadoInventario(fila.cantidad).replace(' ', '-').toLowerCase()}`}>{obtenerEstadoInventario(fila.cantidad)}</span> },
          ]}
          datos={productos}
        />
      </section>
    </>
  );
}

export default Reportes;

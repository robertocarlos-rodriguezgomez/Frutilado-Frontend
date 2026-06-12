// Panel principal con indicadores clave de ventas, clientes, productos e inventario.
import CardResumen from '../components/CardResumen.jsx';
import Tabla from '../components/Tabla.jsx';
import { formatearMoneda, obtenerEstadoInventario } from '../services/api.js';

function Dashboard({ productos, clientes, ventas }) {
  const ventasDelDia = ventas
    .filter((venta) => venta.fecha === '2026-06-11')
    .reduce((suma, venta) => suma + venta.total, 0);
  const alertas = productos.filter((producto) => obtenerEstadoInventario(producto.cantidad) !== 'Disponible');

  return (
    <>
      <div className="page-heading">
        <span className="section-kicker">Panel principal</span>
        <h1>Dashboard operativo</h1>
        <p>Resumen de la gestion comercial e inventario actual de la heladeria Frutilado.</p>
      </div>
      <section className="summary-grid">
        <CardResumen titulo="Ventas del dia" valor={formatearMoneda(ventasDelDia)} icono="bi-cash-coin" variante="success" />
        <CardResumen titulo="Productos registrados" valor={productos.length} icono="bi-cup-straw" variante="warning" />
        <CardResumen titulo="Clientes registrados" valor={clientes.length} icono="bi-people" variante="info" />
        <CardResumen titulo="Alertas de inventario" valor={alertas.length} icono="bi-exclamation-circle" variante="danger" />
      </section>
      <section className="content-panel">
        <div className="panel-header">
          <h2>Alertas recientes</h2>
          <span className="badge text-bg-light">Control de existencias</span>
        </div>
        <Tabla
          columnas={[
            { campo: 'nombre', titulo: 'Producto' },
            { campo: 'cantidad', titulo: 'Cantidad' },
            { campo: 'estadoInventario', titulo: 'Estado', render: (fila) => <span className={`status ${obtenerEstadoInventario(fila.cantidad).replace(' ', '-').toLowerCase()}`}>{obtenerEstadoInventario(fila.cantidad)}</span> },
          ]}
          datos={alertas}
        />
      </section>
    </>
  );
}

export default Dashboard;

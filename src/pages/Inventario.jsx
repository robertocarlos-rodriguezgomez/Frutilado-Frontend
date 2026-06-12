// Modulo para controlar existencias y clasificar el estado de inventario.
import Tabla from '../components/Tabla.jsx';
import CardResumen from '../components/CardResumen.jsx';
import { obtenerEstadoInventario } from '../services/api.js';

function Inventario({ productos }) {
  const inventario = productos.map((producto) => ({
    ...producto,
    estadoInventario: obtenerEstadoInventario(producto.cantidad),
  }));
  const disponibles = inventario.filter((producto) => producto.estadoInventario === 'Disponible').length;
  const bajos = inventario.filter((producto) => producto.estadoInventario === 'Stock bajo').length;
  const agotados = inventario.filter((producto) => producto.estadoInventario === 'Agotado').length;

  return (
    <>
      <div className="page-heading">
        <span className="section-kicker">Existencias</span>
        <h1>Inventario</h1>
        <p>Supervisa cantidades disponibles, alertas de stock bajo y productos agotados.</p>
      </div>
      <section className="summary-grid">
        <CardResumen titulo="Disponibles" valor={disponibles} icono="bi-check-circle" variante="success" />
        <CardResumen titulo="Stock bajo" valor={bajos} icono="bi-exclamation-circle" variante="warning" />
        <CardResumen titulo="Agotados" valor={agotados} icono="bi-x-circle" variante="danger" />
      </section>
      <section className="content-panel">
        <div className="panel-header">
          <h2>Estado de inventario</h2>
          <span className="badge text-bg-light">{inventario.length} productos</span>
        </div>
        <Tabla
          columnas={[
            { campo: 'nombre', titulo: 'Producto' },
            { campo: 'cantidad', titulo: 'Cantidad disponible' },
            { campo: 'estadoInventario', titulo: 'Estado', render: (fila) => <span className={`status ${fila.estadoInventario.replace(' ', '-').toLowerCase()}`}>{fila.estadoInventario}</span> },
          ]}
          datos={inventario}
        />
      </section>
    </>
  );
}

export default Inventario;

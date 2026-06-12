// Componente encargado de renderizar tablas modernas con acciones opcionales.
function Tabla({ columnas, datos, acciones }) {
  return (
    <div className="table-responsive table-shell">
      <table className="table align-middle">
        <thead>
          <tr>
            {columnas.map((columna) => (
              <th key={columna.campo}>{columna.titulo}</th>
            ))}
            {acciones && <th className="text-end">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {datos.length === 0 ? (
            <tr>
              <td colSpan={columnas.length + (acciones ? 1 : 0)} className="text-center text-muted py-4">
                No hay registros disponibles.
              </td>
            </tr>
          ) : (
            datos.map((fila) => (
              <tr key={fila.id}>
                {columnas.map((columna) => (
                  <td key={`${fila.id}-${columna.campo}`}>
                    {columna.render ? columna.render(fila) : fila[columna.campo]}
                  </td>
                ))}
                {acciones && <td className="text-end table-actions">{acciones(fila)}</td>}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Tabla;

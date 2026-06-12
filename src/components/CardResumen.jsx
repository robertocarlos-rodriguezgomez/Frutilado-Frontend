// Componente reutilizable para mostrar indicadores principales del dashboard y reportes.
function CardResumen({ titulo, valor, icono, variante = 'primary', detalle }) {
  return (
    <article className={`summary-card summary-card-${variante}`}>
      <div className="summary-icon">
        <i className={`bi ${icono}`} aria-hidden="true"></i>
      </div>
      <div>
        <p>{titulo}</p>
        <strong>{valor}</strong>
        {detalle && <span>{detalle}</span>}
      </div>
    </article>
  );
}

export default CardResumen;

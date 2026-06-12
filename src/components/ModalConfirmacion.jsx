// Modal reutilizable para confirmar eliminaciones y acciones criticas.
function ModalConfirmacion({ visible, mensaje, onConfirmar, onCancelar }) {
  if (!visible) return null;

  return (
    <div className="modal-backdrop-custom" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-icon">
          <i className="bi bi-exclamation-triangle" aria-hidden="true"></i>
        </div>
        <h2>Confirmar accion</h2>
        <p>{mensaje}</p>
        <div className="modal-actions">
          <button className="btn btn-outline-secondary" type="button" onClick={onCancelar}>
            Cancelar
          </button>
          <button className="btn btn-danger" type="button" onClick={onConfirmar}>
            Confirmar eliminacion
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalConfirmacion;

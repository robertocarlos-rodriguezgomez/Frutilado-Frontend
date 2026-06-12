// Servicio local que centraliza operaciones CRUD simuladas para la evidencia front-end.
export const crearRegistro = (coleccion, datos) => [
  ...coleccion,
  { ...datos, id: Date.now() },
];

export const actualizarRegistro = (coleccion, id, datos) =>
  coleccion.map((registro) => (registro.id === id ? { ...registro, ...datos } : registro));

export const eliminarRegistro = (coleccion, id) =>
  coleccion.filter((registro) => registro.id !== id);

export const autenticarUsuario = ({ correo, password }) =>
  correo.trim().toLowerCase() === 'admin@frutilado.com' && password.trim().length >= 4;

export const formatearMoneda = (valor) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(valor || 0));

export const obtenerEstadoInventario = (cantidad) => {
  if (Number(cantidad) <= 0) return 'Agotado';
  if (Number(cantidad) <= 8) return 'Stock bajo';
  return 'Disponible';
};

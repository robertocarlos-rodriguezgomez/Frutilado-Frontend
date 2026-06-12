// Datos iniciales simulados para presentar el front-end sin depender de un backend.
export const categoriasIniciales = [
  { id: 1, nombre: 'Helados', descripcion: 'Productos industriales y artesanales frios' },
  { id: 2, nombre: 'Bebidas', descripcion: 'Bebidas frias para venta al detal' },
  { id: 3, nombre: 'Postres', descripcion: 'Brownies, ensaladas y acompanamientos' },
  { id: 4, nombre: 'Dulces', descripcion: 'Dulceria y productos complementarios' },
];

export const productosIniciales = [
  { id: 1, codigo: 'HEL-001', nombre: 'Helado chocolate', categoria: 'Helados', precio: 4500, cantidad: 36, estado: 'Activo' },
  { id: 2, codigo: 'HEL-002', nombre: 'Helado vainilla', categoria: 'Helados', precio: 4200, cantidad: 26, estado: 'Activo' },
  { id: 3, codigo: 'BEB-001', nombre: 'Malteada fresa', categoria: 'Bebidas', precio: 8500, cantidad: 12, estado: 'Activo' },
  { id: 4, codigo: 'POS-001', nombre: 'Brownie', categoria: 'Postres', precio: 5500, cantidad: 6, estado: 'Activo' },
  { id: 5, codigo: 'POS-002', nombre: 'Ensalada de frutas', categoria: 'Postres', precio: 12000, cantidad: 0, estado: 'Inactivo' },
];

export const usuariosIniciales = [
  { id: 1, nombre: 'Laura Martinez', documento: '1002456789', correo: 'admin@frutilado.com', rol: 'Administrador', estado: 'Activo' },
  { id: 2, nombre: 'Carlos Rojas', documento: '1010123456', correo: 'ventas@frutilado.com', rol: 'Vendedor', estado: 'Activo' },
];

export const clientesIniciales = [
  { id: 1, nombre: 'Ana Gomez', documento: '52555777', telefono: '3104567890', correo: 'ana.gomez@email.com' },
  { id: 2, nombre: 'Distribuidora La 80', documento: '900123456', telefono: '6015558899', correo: 'compras@la80.com' },
  { id: 3, nombre: 'Miguel Torres', documento: '80111222', telefono: '3157894561', correo: 'miguel@email.com' },
];

export const ventasIniciales = [
  { id: 1, factura: 'FE-2026-001', cliente: 'Ana Gomez', producto: 'Helado chocolate', cantidad: 3, total: 13500, fecha: '2026-06-11' },
  { id: 2, factura: 'FE-2026-002', cliente: 'Distribuidora La 80', producto: 'Malteada fresa', cantidad: 8, total: 68000, fecha: '2026-06-11' },
  { id: 3, factura: 'FE-2026-003', cliente: 'Miguel Torres', producto: 'Brownie', cantidad: 2, total: 11000, fecha: '2026-06-10' },
];

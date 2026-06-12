# Frutilado Front-end

## Descripción

Proyecto web tipo Single Page Application desarrollado como evidencia **GA7-220501096-AA4-EV03: Componente front-end del proyecto formativo y proyectos de clase** para el programa Tecnólogo en Análisis y Desarrollo de Software (ADSO) del SENA.

El sistema simula la gestión front-end de facturación electrónica e inventarios para la heladería **Frutilado**, que comercializa helados industriales y artesanales, productos al por mayor y al detal, malteadas, ensaladas de frutas con helado, brownies, dulces y bebidas.

## Tecnologías

- React.js con Vite
- JavaScript moderno
- HTML5
- CSS3
- Bootstrap 5
- Bootstrap Icons
- React Router DOM
- Git

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

Luego abra la URL local que muestra Vite en la terminal.

Credenciales de prueba:

- Correo: `admin@frutilado.com`
- Contraseña: cualquier valor de mínimo 4 caracteres

## Estructura

```text
Frutilado-Frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Funcionalidades

- Login con validación de campos obligatorios y mensajes de error.
- Dashboard con ventas del día, productos registrados, clientes registrados y alertas de inventario.
- CRUD de usuarios con roles Administrador y Vendedor.
- CRUD de clientes.
- CRUD de productos con productos iniciales.
- Gestión independiente de categorías.
- Inventario con estados Disponible, Stock bajo y Agotado.
- Facturación con cliente, producto, cantidad, numero de factura, fecha y total.
- Reportes de ventas realizadas, productos mas vendidos y estado del inventario.
- Confirmaciones antes de eliminar usuarios, clientes, productos y categorías.
- Navegación SPA con React Router DOM.
- Interfaz responsive para computador, tablet y celular.

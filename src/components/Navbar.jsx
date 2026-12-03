//Creamos el navbar que contiene los botones de navegación de la aplicación
import { useNavigate, useLocation } from 'react-router-dom';

const BOTONES = [
  { texto: 'Inicio', icono: '🏠', ruta: '/', exacta: true },
  { texto: 'Vitrina', icono: '🛍️', ruta: '/catalogo', exacta: false },
  { texto: 'Mi Carrito', icono: '🛒', ruta: '/compras', exacta: true },
  { texto: 'Pedido', icono: '🧾', ruta: '/compras/resumen', exacta: true },
];

function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const estaActivo = (boton) =>
    boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

  return (
    <nav className="navbar">
      {BOTONES.map((boton) => (
        <button
          key={boton.ruta}
          type="button"
          className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
          onClick={() => navigate(boton.ruta)}
        >
          {boton.icono} {boton.texto}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
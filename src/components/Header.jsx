//Creamos Header que contiene el titulo y logo de la pagina
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import logo from '../assets/logo.svg';
import { useCarritoStore } from '../store/useCarritoStore.js';

function Header() {
  const navigate = useNavigate();

  const totalUnidades = useCarritoStore((state) =>
    state.productos.reduce((acumulado, p) => acumulado + p.cantidad, 0)
  );

  useEffect(() => {
    document.title = totalUnidades > 0 ? `(${totalUnidades}) Market SENA` : 'Market SENA';
  }, [totalUnidades]);

  return (
    <header className="header">
      <div className="header__marca">
        <img src={logo} alt="Logo de Market SENA" className="header__logo" />
        <div>
          <h1 className="header__titulo">Frutivalle</h1>
          <p className="header__lema">Tu mercado en línea hecho con React</p>
        </div>
      </div>

      <button type="button" className="header__carrito" onClick={() => navigate('/compras')}>
        🛒
        {totalUnidades > 0 && <span className="header__burbuja">{totalUnidades}</span>}
      </button>
    </header>
  );
}

export default Header;
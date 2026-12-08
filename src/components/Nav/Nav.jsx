import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Nav.css';

export const Nav = () => {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/productos">Productos</Link>
        </li>
        <li>
          <Link
            to="/carrito"
            aria-label={`Carrito con ${totalItems} productos`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <span aria-hidden="true">🛒</span>
            <span>Carrito</span>
            <span
              style={{
                backgroundColor: '#0284c7',
                color: '#ffffff',
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '0.1rem 0.45rem',
                borderRadius: '999px'
              }}
            >
              {totalItems}
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
};
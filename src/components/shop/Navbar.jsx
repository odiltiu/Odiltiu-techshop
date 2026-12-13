import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/cartContext.js';

const linkClass = ({ isActive }) => (isActive ? 'active' : '');

export default function Navbar({ storeName }) {
  const { count } = useCart();

  return (
    <header className="shop-header">
      <Link to="/" className="shop-brand">⚡ {storeName}</Link>
      <nav className="shop-nav">
        <NavLink to="/" end className={linkClass}>Bosh sahifa</NavLink>
        <NavLink to="/katalog" className={linkClass}>Katalog</NavLink>
        <NavLink to="/savat" className={linkClass}>
          🛒 Savat {count > 0 && <span className="cart-badge">{count}</span>}
        </NavLink>
        <Link to="/admin" className="shop-admin-link">Admin</Link>
      </nav>
    </header>
  );
}

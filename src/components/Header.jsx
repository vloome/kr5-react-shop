import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatProductCount } from '../utils/productUtils.js';

const navigation = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Заявка' },
];

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="site-logo" to="/" aria-label="ShopProject — главная">
          <span className="logo-mark" aria-hidden="true">S</span>
          <span>ShopProject</span>
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/cart"
            aria-label={`Корзина, ${formatProductCount(itemCount)}`}
            className={({ isActive }) => `nav-link cart-link${isActive ? ' is-active' : ''}`}
          >
            Корзина <span className="cart-count" aria-hidden="true">{itemCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

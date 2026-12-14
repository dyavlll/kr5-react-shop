import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useShop } from './Shop';
export default function Header() {
  const { count, favorites } = useShop();
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          menu.current.focus();
        }
      }}
    >
      <div className="site-header__inner">
        <Link to="/" className="site-logo">
          Te<span className="site-logo__highlight">LI</span>phone
          <span className="site-logo__dot">.</span>
        </Link>
        <button
          className="menu"
          ref={menu}
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Меню
        </button>
        <nav className="site-nav" id="nav" aria-label="Основная навигация">
          {Object.entries({
            '/': 'Главная',
            '/catalog': 'Каталог',
            '/favorites': 'Избранное (' + favorites.length + ')',
            '/order': 'Заявка',
          }).map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className="site-nav__link"
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Link className="button button--small site-header__button" to="/cart">
          Корзина{' '}
          <span id="count" aria-live="polite">
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}

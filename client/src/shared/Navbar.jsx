import { useState } from 'react';
import { LawaLogo } from './LawaLogo.jsx';
import { Menu, ShoppingCart, X } from './icons.jsx';
import './navbar.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'tips', label: 'Did You Know' },
  { id: 'track', label: 'Track Order' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contacts' },
  { id: 'support', label: 'Support' },
];

export function Navbar({ activePage, onNavigate, cartCount, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (id) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="navbar-wrap">
      <div className="navbar-inner glass-surface">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          style={{ border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
        >
          <LawaLogo size={40} />
        </button>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link-btn ${activePage === item.id ? 'active' : ''}`}
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <button type="button" className="cart-trigger-btn" onClick={onOpenCart}>
            <ShoppingCart size={18} />
            <span>Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

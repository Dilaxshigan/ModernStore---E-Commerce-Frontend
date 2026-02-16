import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

export default function Header() {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="header">
      <div className="header-container container">
        <Link to="/" className="logo">
          <span className="logo-icon">◆</span>
          <span className="logo-text">ModernStore</span>
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Shop</Link>
          <Link to="/cart" className="nav-link cart-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 2L6 6M15 2l3 4M6 6h12v13a2 2 0 01-2 2H8a2 2 0 01-2-2V6z"/>
              <circle cx="9" cy="11" r="1"/>
              <circle cx="15" cy="11" r="1"/>
            </svg>
            <span className="cart-text">Cart</span>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

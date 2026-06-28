import { useCartTotal } from '../context/CartContext';
import './BottomNav.css';

export function BottomNav({ active, onNavigate }) {
  const { count } = useCartTotal();

  const items = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'menu', icon: '🔍', label: 'Buscar' },
    { id: 'cart', icon: '🛒', label: 'Carrito', badge: count },
    { id: 'account', icon: '👤', label: 'Cuenta' },
  ];

  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${active === item.id ? 'nav-item--active' : ''}`}
          onClick={() => onNavigate(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
          {item.badge > 0 && <span className="nav-badge">{item.badge}</span>}
        </button>
      ))}
    </nav>
  );
}

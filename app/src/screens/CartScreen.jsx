import { Header } from '../components/Header';
import { CartItem } from '../components/CartItem';
import { useCart, useCartTotal } from '../context/CartContext';
import './CartScreen.css';

export function CartScreen({ onNavigate }) {
  const cart = useCart();
  const { subtotal, shipping, total } = useCartTotal();

  return (
    <div className="screen">
      <Header title="Tu carrito" onBack={() => onNavigate('home')} />

      <div className="screen-content cart-content">
        {cart.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon">🛒</span>
            <p className="cart-empty-text">Tu carrito está vacío</p>
            <button className="btn-secondary" onClick={() => onNavigate('menu')}>
              Ver menú
            </button>
          </div>
        ) : (
          cart.map((item) => <CartItem key={item.id} item={item} />)
        )}
      </div>

      {cart.length > 0 && (
        <>
          <div className="cart-summary">
            <div className="summary-row">
              <span className="summary-label">Subtotal</span>
              <span className="summary-value">${subtotal.toLocaleString('es-AR')}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Envío</span>
              <span className="summary-value">${shipping.toLocaleString('es-AR')}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span className="summary-total-price">${total.toLocaleString('es-AR')}</span>
            </div>
          </div>

          <div className="cart-actions">
            <button className="btn-primary" onClick={() => onNavigate('checkout')}>
              Ir a checkout
            </button>
            <button className="btn-secondary" onClick={() => onNavigate('home')}>
              Seguir comprando
            </button>
          </div>
        </>
      )}
    </div>
  );
}

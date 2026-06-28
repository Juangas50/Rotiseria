import { useCartDispatch } from '../context/CartContext';
import './CartItem.css';

export function CartItem({ item }) {
  const dispatch = useCartDispatch();

  return (
    <div className="cart-item">
      <div className="cart-item-image" />
      <div className="cart-item-details">
        <div className="cart-item-name">{item.name}</div>
        <div className="cart-item-unit">${item.price.toLocaleString('es-AR')} c/u</div>
        <div className="quantity-control">
          <button
            className="quantity-btn"
            onClick={() => dispatch({ type: 'decrease', id: item.id })}
            aria-label="Reducir cantidad"
          >
            −
          </button>
          <span className="quantity-value">{item.quantity}</span>
          <button
            className="quantity-btn"
            onClick={() => dispatch({ type: 'increase', id: item.id })}
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>
      </div>
      <div className="cart-item-right">
        <div className="cart-item-total">
          ${(item.price * item.quantity).toLocaleString('es-AR')}
        </div>
        <button
          className="cart-item-remove"
          onClick={() => dispatch({ type: 'remove', id: item.id })}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

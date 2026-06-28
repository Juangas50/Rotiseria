import { useCartDispatch } from '../context/CartContext';
import { useToast } from './Toast';
import './ProductCard.css';

export function ProductCard({ product }) {
  const dispatch = useCartDispatch();
  const showToast = useToast();

  function handleAdd() {
    dispatch({ type: 'add', product });
    showToast(`${product.name} agregado al carrito`);
  }

  return (
    <button className="product-card" onClick={handleAdd}>
      {product.discount && (
        <span className="product-badge">-{product.discount}%</span>
      )}
      <div className="product-image" />
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.description}</div>
        <div className="product-price">
          ${product.price.toLocaleString('es-AR')}
          {product.originalPrice && (
            <span className="product-price-old">
              ${product.originalPrice.toLocaleString('es-AR')}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

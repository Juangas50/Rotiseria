import './SuccessScreen.css';

export function SuccessScreen({ order, onNavigate }) {
  function handleShare() {
    const text = `Pedido #${order.number} en Rotisería Silvina - Total: $${order.total.toLocaleString('es-AR')}`;
    if (navigator.share) {
      navigator.share({ title: 'Mi pedido', text }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(text);
    }
  }

  return (
    <div className="screen">
      <div className="screen-content">
        <div className="success-banner">
          <div className="success-icon">✓</div>
          <h1 className="success-title">¡Pedido confirmado!</h1>
          <p className="success-subtitle">Tu comida está siendo preparada</p>
        </div>

        <div className="order-number-box">
          <p className="order-number-label">Número de pedido</p>
          <p className="order-number-value">#{order.number}</p>
        </div>

        <div className="info-box info-box--success">
          <p className="info-box-title">⏱️ Hora estimada</p>
          <p className="info-box-text">{order.time} (18 minutos)</p>
        </div>

        <div className="info-box info-box--warning">
          <p className="info-box-title">
            {order.delivery === 'retiro' ? '📍 Retiro en local' : '🚗 Delivery'}
          </p>
          <p className="info-box-text">
            {order.delivery === 'retiro'
              ? 'Av. Principal 123, Luque'
              : order.address}
          </p>
        </div>

        <div className="order-summary">
          <p className="order-summary-label">Resumen:</p>
          {order.items.map((item) => (
            <div key={item.id} className="order-summary-row">
              <span className="order-summary-name">
                {item.name} × {item.quantity}
              </span>
              <span className="order-summary-price">
                ${(item.price * item.quantity).toLocaleString('es-AR')}
              </span>
            </div>
          ))}
          <div className="order-summary-total">
            <span>Total</span>
            <span className="order-summary-total-price">
              ${order.total.toLocaleString('es-AR')}
            </span>
          </div>
        </div>
      </div>

      <div className="success-cta">
        <button className="btn-primary" onClick={() => onNavigate('tracking')}>
          Ver estado del pedido
        </button>
      </div>

      <div className="success-actions">
        <button className="btn-half btn-half--primary" onClick={handleShare}>
          Compartir
        </button>
        <button
          className="btn-half btn-half--secondary"
          onClick={() => onNavigate('home')}
        >
          Home
        </button>
      </div>
    </div>
  );
}

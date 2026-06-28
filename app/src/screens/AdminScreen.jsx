import { useState, useEffect } from 'react';
import { mockOrders } from '../data/orders';
import './AdminScreen.css';

const STATUSES = ['nuevo', 'preparando', 'listo', 'entregado'];
const STATUS_CONFIG = {
  nuevo: { label: '🆕 NUEVO', color: '#FF6F00' },
  preparando: { label: '⏳ PREPARANDO', color: '#2196F3' },
  listo: { label: '✅ LISTO', color: '#4CAF50' },
  entregado: { label: '📦 ENTREGADO', color: '#9C27B0' },
};

export function AdminScreen({ onExit }) {
  const [orders, setOrders] = useState(mockOrders);
  const [notification, setNotification] = useState(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  function moveOrder(orderId) {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const idx = STATUSES.indexOf(o.status);
        if (idx >= STATUSES.length - 1) return o;
        const newStatus = STATUSES[idx + 1];

        if (newStatus === 'listo') {
          setNotification(`Pedido #${o.id} está listo para ${o.deliveryType === 'retiro' ? 'retirar' : 'entregar'}`);
          setTimeout(() => setNotification(null), 4000);
        }

        return { ...o, status: newStatus };
      })
    );
  }

  const grouped = STATUSES.reduce((acc, s) => {
    acc[s] = orders.filter((o) => o.status === s);
    return acc;
  }, {});

  const todaySales = orders
    .filter((o) => o.status === 'entregado')
    .reduce((sum, o) => sum + o.total, 0);

  const timeStr = now.toLocaleDateString('es-AR', {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="admin">
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Silvina</h1>
          <p className="admin-subtitle">Panel de administración</p>
        </div>
        <div className="admin-header-right">
          <p className="admin-time">{timeStr}</p>
          <span className="admin-status-badge">🟢 Abierto</span>
          <button className="admin-exit-btn" onClick={onExit}>
            Ver tienda →
          </button>
        </div>
      </header>

      <div className="admin-stats">
        <div className="stat-card">
          <p className="stat-label">Nuevos hoy</p>
          <p className="stat-value">{grouped.nuevo.length + grouped.preparando.length + grouped.listo.length + grouped.entregado.length}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">En preparación</p>
          <p className="stat-value">{grouped.preparando.length}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Listos</p>
          <p className="stat-value">{grouped.listo.length}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Hoy ($)</p>
          <p className="stat-value">${todaySales.toLocaleString('es-AR')}</p>
        </div>
      </div>

      <div className="kanban">
        {STATUSES.map((status) => {
          const config = STATUS_CONFIG[status];
          const columnOrders = grouped[status];
          return (
            <div className="kanban-column" key={status}>
              <div
                className="kanban-column-header"
                style={{ background: config.color }}
              >
                {config.label}
                <span className="kanban-count">{columnOrders.length}</span>
              </div>
              <div className="kanban-column-content">
                {columnOrders.map((order) => (
                  <div
                    key={order.id}
                    className={`order-card order-card--${status}`}
                    style={{ borderLeftColor: config.color }}
                    onClick={() => status !== 'entregado' && moveOrder(order.id)}
                  >
                    <p className="order-card-number">Pedido #{order.id}</p>
                    <div className="order-card-items">
                      {order.items.map((item, i) => (
                        <span key={i}>
                          • {item.name}
                          {item.quantity > 1 ? ` (${item.quantity})` : ''}
                          <br />
                        </span>
                      ))}
                    </div>
                    <div className="order-card-meta">
                      <span className="order-type-badge">
                        {order.deliveryType === 'retiro' ? 'Retiro' : 'Delivery'}
                      </span>
                      <span className="order-time-badge">
                        {status === 'listo' ? '✓ Notificado' : order.time}
                        {status === 'preparando' && ' ⏱️'}
                      </span>
                    </div>
                    {status !== 'entregado' && (
                      <button
                        className="order-advance-btn"
                        style={{ background: STATUS_CONFIG[STATUSES[STATUSES.indexOf(status) + 1]]?.color }}
                      >
                        Mover a {STATUS_CONFIG[STATUSES[STATUSES.indexOf(status) + 1]]?.label.split(' ').slice(1).join(' ')}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="admin-management">
        <h2 className="admin-management-title">⚙️ Gestión rápida</h2>
        <div className="management-grid">
          <ManagementItem
            label="Horario de atención"
            value="10:00 - 22:00"
            action="Editar"
          />
          <ManagementItem
            label="Estado del negocio"
            value="Abierto"
            action="Cambiar"
          />
          <ManagementItem
            label="Productos activos"
            value="12 productos"
            action="Ver"
          />
          <ManagementItem
            label="Reportes de hoy"
            value={`$${todaySales.toLocaleString('es-AR')} en ventas`}
            action="Descargar"
          />
        </div>
      </div>

      {notification && (
        <div className="admin-notification">
          <p className="admin-notification-title">✅ Pedido listo</p>
          <p className="admin-notification-text">{notification}</p>
        </div>
      )}
    </div>
  );
}

function ManagementItem({ label, value, action }) {
  return (
    <div className="management-item">
      <div>
        <p className="management-item-label">{label}</p>
        <p className="management-item-value">{value}</p>
      </div>
      <button className="management-item-btn">{action}</button>
    </div>
  );
}

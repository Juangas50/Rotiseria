import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import './TrackingScreen.css';

const STEPS = [
  { key: 'nuevo', label: 'Pedido recibido', icon: '📋' },
  { key: 'preparando', label: 'Preparando', icon: '👩‍🍳' },
  { key: 'listo', label: 'Listo', icon: '✅' },
  { key: 'entregado', label: 'Entregado', icon: '🎉' },
];

export function TrackingScreen({ order, onNavigate }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setCurrentStep(1), 5000);
    const t2 = setTimeout(() => setCurrentStep(2), 15000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="screen">
      <Header title="Estado del pedido" onBack={() => onNavigate('home')} />

      <div className="screen-content">
        <div className="tracking-number-box">
          <p className="tracking-number-label">Pedido</p>
          <p className="tracking-number-value">#{order.number}</p>
        </div>

        <div className="tracking-steps">
          {STEPS.map((step, i) => {
            const done = i <= currentStep;
            const active = i === currentStep;
            return (
              <div
                key={step.key}
                className={`tracking-step ${done ? 'tracking-step--done' : ''} ${active ? 'tracking-step--active' : ''}`}
              >
                <div className="tracking-step-indicator">
                  <div className="tracking-step-dot">
                    {done ? '✓' : (i + 1)}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`tracking-step-line ${done ? 'tracking-step-line--done' : ''}`} />
                  )}
                </div>
                <div className="tracking-step-content">
                  <span className="tracking-step-icon">{step.icon}</span>
                  <div>
                    <p className="tracking-step-label">{step.label}</p>
                    {active && (
                      <p className="tracking-step-status">En progreso...</p>
                    )}
                    {done && !active && (
                      <p className="tracking-step-status tracking-step-status--done">Completado</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="info-box info-box--success">
          <p className="info-box-title">⏱️ Hora estimada</p>
          <p className="info-box-text">{order.time}</p>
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

        <div className="tracking-summary">
          {order.items.map((item) => (
            <div key={item.id} className="tracking-summary-row">
              <span>{item.name} × {item.quantity}</span>
              <span className="tracking-summary-price">
                ${(item.price * item.quantity).toLocaleString('es-AR')}
              </span>
            </div>
          ))}
          <div className="tracking-summary-total">
            <span>Total</span>
            <span>${order.total.toLocaleString('es-AR')}</span>
          </div>
        </div>
      </div>

      <div className="tracking-footer">
        <button className="btn-primary" onClick={() => onNavigate('home')}>
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

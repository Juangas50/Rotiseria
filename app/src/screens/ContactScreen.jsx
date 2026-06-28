import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import './StaticScreens.css';

export function ContactScreen({ onNavigate }) {
  return (
    <div className="screen">
      <Header title="Contacto" onBack={() => onNavigate('home')} />

      <div className="screen-content static-content">
        <section className="static-section">
          <h3 className="static-section-title">Hablemos</h3>
          <p className="static-text">
            ¿Tenés alguna consulta o querés hacer un pedido especial?
            Contactanos por cualquiera de estos medios.
          </p>
        </section>

        <div className="contact-cards">
          <a
            href="https://wa.me/5493815123456"
            className="contact-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-card-icon">💬</span>
            <div>
              <p className="contact-card-label">WhatsApp</p>
              <p className="contact-card-value">+54 9 3815 123456</p>
            </div>
          </a>

          <a href="tel:+5493815123456" className="contact-card">
            <span className="contact-card-icon">📞</span>
            <div>
              <p className="contact-card-label">Teléfono</p>
              <p className="contact-card-value">+54 9 3815 123456</p>
            </div>
          </a>

          <div className="contact-card">
            <span className="contact-card-icon">📍</span>
            <div>
              <p className="contact-card-label">Dirección</p>
              <p className="contact-card-value">Av. Principal 123, Luque, Córdoba</p>
            </div>
          </div>

          <div className="contact-card">
            <span className="contact-card-icon">🕐</span>
            <div>
              <p className="contact-card-label">Horario</p>
              <p className="contact-card-value">Lun-Vie 10-22hs / Sáb-Dom 10-14hs</p>
            </div>
          </div>
        </div>

        <section className="static-section">
          <h3 className="static-section-title">Zona de delivery</h3>
          <div className="delivery-zone">
            <p className="delivery-zone-text">
              Hacemos entregas en un radio de 2-3 km desde nuestro local.
            </p>
            <div className="delivery-zone-map" />
          </div>
        </section>
      </div>

      <BottomNav active="" onNavigate={onNavigate} />
    </div>
  );
}

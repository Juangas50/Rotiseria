import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import './StaticScreens.css';

export function AboutScreen({ onNavigate }) {
  return (
    <div className="screen">
      <Header title="Sobre nosotros" onBack={() => onNavigate('home')} />

      <div className="screen-content static-content">
        <div className="static-hero">
          <h2 className="static-hero-title">Rotisería Silvina</h2>
          <p className="static-hero-subtitle">
            Comida casera con amor, desde Luque, Córdoba
          </p>
        </div>

        <section className="static-section">
          <h3 className="static-section-title">Nuestra historia</h3>
          <p className="static-text">
            Silvina comenzó cocinando para su familia y vecinos. Lo que empezó
            como un hobby se convirtió en la rotisería favorita del barrio.
            Cada plato está hecho con recetas de la abuela, ingredientes
            frescos y mucho cariño.
          </p>
        </section>

        <section className="static-section">
          <h3 className="static-section-title">Qué nos hace diferentes</h3>
          <ul className="static-list">
            <li>🍗 Pollo fresco todos los días</li>
            <li>👩‍🍳 Recetas caseras de toda la vida</li>
            <li>📍 Ubicados en el corazón de Luque</li>
            <li>🚗 Delivery en la zona</li>
            <li>💵 Pagá como quieras</li>
          </ul>
        </section>

        <section className="static-section">
          <h3 className="static-section-title">Horarios</h3>
          <div className="schedule">
            <div className="schedule-row">
              <span>Lunes a Viernes</span>
              <span className="schedule-time">10:00 - 14:00 / 18:00 - 22:00</span>
            </div>
            <div className="schedule-row">
              <span>Sábados</span>
              <span className="schedule-time">10:00 - 14:00</span>
            </div>
            <div className="schedule-row">
              <span>Domingos</span>
              <span className="schedule-time">11:00 - 14:00</span>
            </div>
          </div>
        </section>
      </div>

      <BottomNav active="" onNavigate={onNavigate} />
    </div>
  );
}

import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import './AccountScreen.css';

export function AccountScreen({ onNavigate }) {
  const links = [
    { id: 'about', icon: '🏠', label: 'Sobre nosotros', desc: 'Conocé nuestra historia' },
    { id: 'contact', icon: '📞', label: 'Contacto', desc: 'WhatsApp, teléfono, dirección' },
    { id: 'admin', icon: '👩‍🍳', label: 'Panel Silvina', desc: 'Administración de pedidos' },
  ];

  return (
    <div className="screen">
      <Header title="Mi cuenta" />

      <div className="screen-content">
        <div className="account-user">
          <div className="account-avatar">👤</div>
          <div>
            <p className="account-name">Invitado</p>
            <p className="account-sub">No necesitás cuenta para pedir</p>
          </div>
        </div>

        <div className="account-links">
          {links.map((link) => (
            <button
              key={link.id}
              className="account-link"
              onClick={() => onNavigate(link.id)}
            >
              <span className="account-link-icon">{link.icon}</span>
              <div className="account-link-text">
                <p className="account-link-label">{link.label}</p>
                <p className="account-link-desc">{link.desc}</p>
              </div>
              <span className="account-link-arrow">→</span>
            </button>
          ))}
        </div>
      </div>

      <BottomNav active="account" onNavigate={onNavigate} />
    </div>
  );
}

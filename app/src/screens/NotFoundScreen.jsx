import './StaticScreens.css';

export function NotFoundScreen({ onNavigate }) {
  return (
    <div className="screen">
      <div className="screen-content not-found">
        <span className="not-found-icon">🍗</span>
        <h1 className="not-found-title">404</h1>
        <p className="not-found-text">
          ¡Ups! Esta página no existe.
          <br />
          Pero nuestro pollo sí.
        </p>
        <button className="btn-primary" onClick={() => onNavigate('home')}>
          Ir al inicio
        </button>
      </div>
    </div>
  );
}

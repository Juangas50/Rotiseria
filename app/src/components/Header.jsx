import './Header.css';

export function Header({ title, subtitle, onBack }) {
  return (
    <header className="header">
      {onBack ? (
        <div className="header-back">
          <button className="header-back-btn" onClick={onBack} aria-label="Volver">
            ←
          </button>
          <h1 className="header-back-title">{title}</h1>
        </div>
      ) : (
        <>
          <h1 className="header-title">{title}</h1>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </>
      )}
    </header>
  );
}

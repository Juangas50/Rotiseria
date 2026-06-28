import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { ProductCard } from '../components/ProductCard';
import { categories, products, dailySpecial } from '../data/products';
import './HomeScreen.css';

export function HomeScreen({ onNavigate }) {
  const featured = products.filter((p) => p.featured).slice(0, 2);
  const homeCategories = categories.slice(0, 4);

  return (
    <div className="screen">
      <Header title="Silvina" subtitle="Rotisería Casera • Luque, Córdoba" />

      <div className="screen-content">
        <div className="hero">
          <h2 className="hero-title">🔥 Especial hoy</h2>
          <p className="hero-product">{dailySpecial.title}</p>
          <p className="hero-subtitle">{dailySpecial.subtitle}</p>
          <button className="hero-btn" onClick={() => onNavigate('menu')}>
            Ver menú completo
          </button>
        </div>

        <section className="home-section">
          <h3 className="section-label">Categorías</h3>
          <div className="category-grid">
            {homeCategories.map((cat) => (
              <button
                key={cat.id}
                className="category-btn"
                onClick={() => onNavigate('menu', cat.id)}
              >
                {cat.emoji} {cat.name}
              </button>
            ))}
          </div>
        </section>

        <section className="home-section">
          <h3 className="section-label">Lo más pedido</h3>
          <div className="products-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>

      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  );
}

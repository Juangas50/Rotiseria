import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { ProductCard } from '../components/ProductCard';
import { categories, products } from '../data/products';
import './MenuScreen.css';

export function MenuScreen({ onNavigate, initialCategory }) {
  const grouped = categories
    .filter((cat) => products.some((p) => p.category === cat.id))
    .map((cat) => ({
      ...cat,
      products: products.filter((p) => p.category === cat.id),
    }));

  return (
    <div className="screen">
      <Header title="Menú" onBack={() => onNavigate('home')} />

      <div className="screen-content">
        {grouped.map((group) => (
          <section key={group.id} className="menu-section" id={`cat-${group.id}`}>
            <h3 className="menu-section-title">
              {group.emoji} {group.name.toUpperCase()}
            </h3>
            <div className="products-grid">
              {group.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <BottomNav active="menu" onNavigate={onNavigate} />
    </div>
  );
}

import { Link, useOutletContext } from 'react-router-dom';
import { getProducts } from '../../api/products.js';
import { useAsync } from '../../hooks/useAsync.js';
import { useCart } from '../../context/cartContext.js';
import { categoryIcon } from '../../utils/format.js';
import ProductCard from '../../components/shop/ProductCard.jsx';
import LoadingState from '../../components/common/LoadingState.jsx';
import ErrorState from '../../components/common/ErrorState.jsx';

const CATEGORIES = ['Zaryadlovchi', 'Kabel', 'Simsiz', "G'ilof", 'Himoya oynasi'];

export default function Home() {
  const { storeInfo } = useOutletContext();
  const { addItem } = useCart();
  const { data: products, loading, error, reload } = useAsync(getProducts);

  const popular = (products || [])
    .filter((p) => p.stock > 0)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4);

  return (
    <>
      <section className="shop-hero">
        <h1>Telefon aksessuarlari bir joyda</h1>
        <p>Zaryadlovchi, kabel, g'ilof va himoya oynalari. Original sifat, qulay narx.</p>
        <Link to="/katalog" className="btn btn-primary btn-lg">Katalogga o'tish</Link>
      </section>

      <section>
        <h2 className="section-title">Kategoriyalar</h2>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/katalog?kategoriya=${encodeURIComponent(c)}`} className="category-tile">
              <span>{categoryIcon(c)}</span>
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title">Ko'p sotilganlar</h2>
        {loading && <LoadingState />}
        {error && <ErrorState message={error} onRetry={reload} />}
        <div className="product-grid">
          {popular.map((p) => (
            <ProductCard key={p.id} product={p} currency={storeInfo.currency} onAdd={addItem} />
          ))}
        </div>
      </section>
    </>
  );
}

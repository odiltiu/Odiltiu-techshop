import { useSearchParams, useOutletContext } from 'react-router-dom';
import { getProducts } from '../../api/products.js';
import { useAsync } from '../../hooks/useAsync.js';
import { useCart } from '../../context/cartContext.js';
import ProductCard from '../../components/shop/ProductCard.jsx';
import LoadingState from '../../components/common/LoadingState.jsx';
import ErrorState from '../../components/common/ErrorState.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function Catalog() {
  const { storeInfo } = useOutletContext();
  const { addItem } = useCart();
  const [params, setParams] = useSearchParams();
  const { data: products, loading, error, reload } = useAsync(getProducts);

  const q = params.get('q') || '';
  const category = params.get('kategoriya') || '';
  const brand = params.get('brend') || '';
  const sort = params.get('saralash') || '';

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const all = products || [];
  const categories = [...new Set(all.map((p) => p.category))];
  const brands = [...new Set(all.map((p) => p.brand))];

  const visible = all
    .filter((p) => {
      const matchQ = `${p.name} ${p.brand}`.toLowerCase().includes(q.toLowerCase());
      return matchQ && (!category || p.category === category) && (!brand || p.brand === brand);
    })
    .sort((a, b) => {
      if (sort === 'arzon') return a.sellPrice - b.sellPrice;
      if (sort === 'qimmat') return b.sellPrice - a.sellPrice;
      if (sort === 'mashhur') return b.sold - a.sold;
      return 0;
    });

  return (
    <>
      <h1 className="page-title">Katalog</h1>

      <div className="filters">
        <input type="search" placeholder="🔎 Tovar qidirish..." value={q}
          onChange={(e) => setParam('q', e.target.value)} aria-label="Qidirish" />
        <select value={category} onChange={(e) => setParam('kategoriya', e.target.value)} aria-label="Kategoriya">
          <option value="">Barcha kategoriyalar</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={brand} onChange={(e) => setParam('brend', e.target.value)} aria-label="Brend">
          <option value="">Barcha brendlar</option>
          {brands.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
        <select value={sort} onChange={(e) => setParam('saralash', e.target.value)} aria-label="Saralash">
          <option value="">Saralash</option>
          <option value="arzon">Avval arzonlari</option>
          <option value="qimmat">Avval qimmatlari</option>
          <option value="mashhur">Ko'p sotilganlar</option>
        </select>
      </div>

      {loading && <LoadingState />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && visible.length === 0 && (
        <EmptyState icon="🔍" title="Hech narsa topilmadi">
          <button type="button" className="btn btn-secondary" onClick={() => setParams({})}>Filtrlarni tozalash</button>
        </EmptyState>
      )}

      <div className="product-grid">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} currency={storeInfo.currency} onAdd={addItem} />
        ))}
      </div>
    </>
  );
}

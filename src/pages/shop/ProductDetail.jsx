import { useState } from 'react';
import { Link, useParams, useOutletContext } from 'react-router-dom';
import { getProduct } from '../../api/products.js';
import { useAsync } from '../../hooks/useAsync.js';
import { useCart } from '../../context/cartContext.js';
import { formatMoney, categoryIcon } from '../../utils/format.js';
import LoadingState from '../../components/common/LoadingState.jsx';
import ErrorState from '../../components/common/ErrorState.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const { storeInfo } = useOutletContext();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { data: product, loading, error, reload } = useAsync(() => getProduct(id), [id]);

  if (loading) return <LoadingState />;
  if (error) {
    return (
      <ErrorState message={error} onRetry={reload}>
        <Link to="/katalog">Katalogga qaytish</Link>
      </ErrorState>
    );
  }

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
  };

  return (
    <>
      <Link to="/katalog" className="back-link">← Katalogga qaytish</Link>
      <div className="detail">
        <div className="detail-thumb"><span>{categoryIcon(product.category)}</span></div>
        <div className="detail-info">
          <small className="product-meta">{product.brand} · {product.category}</small>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatMoney(product.sellPrice, storeInfo.currency)}</p>

          {product.stock === 0 ? (
            <span className="tag tag-out">Tugagan</span>
          ) : (
            <>
              <p className="detail-stock">Omborda: <b>{product.stock} dona</b></p>
              <div className="qty-row">
                <button type="button" className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button type="button" className="qty-btn" onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
              </div>
              <button type="button" className="btn btn-primary btn-lg" onClick={handleAdd}>Savatga qo'shish</button>
            </>
          )}

          {added && <p className="added-note">✅ Savatga qo'shildi. <Link to="/savat">Savatga o'tish</Link></p>}
        </div>
      </div>
    </>
  );
}

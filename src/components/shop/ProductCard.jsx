import { Link } from 'react-router-dom';
import { formatMoney, categoryIcon } from '../../utils/format.js';

export default function ProductCard({ product, currency, onAdd }) {
  const soldOut = product.stock === 0;

  return (
    <article className="product-card">
      <Link to={`/tovar/${product.id}`} className="product-thumb">
        <span>{categoryIcon(product.category)}</span>
      </Link>
      <div className="product-info">
        <small className="product-meta">{product.brand} · {product.category}</small>
        <Link to={`/tovar/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-bottom">
          <strong>{formatMoney(product.sellPrice, currency)}</strong>
          {soldOut ? (
            <span className="tag tag-out">Tugagan</span>
          ) : (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onAdd(product)}>
              Savatga
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

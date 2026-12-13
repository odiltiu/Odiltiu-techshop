import { Link, useOutletContext } from 'react-router-dom';
import { useCart } from '../../context/cartContext.js';
import { formatMoney, categoryIcon } from '../../utils/format.js';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function Cart() {
  const { storeInfo } = useOutletContext();
  const { items, total, setQty, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <EmptyState icon="🛒" title="Savat bo'sh">
        <Link to="/katalog" className="btn btn-primary">Katalogga o'tish</Link>
      </EmptyState>
    );
  }

  return (
    <>
      <h1 className="page-title">Savat</h1>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-thumb">{categoryIcon(item.category)}</div>
              <div className="cart-main">
                <Link to={`/tovar/${item.id}`} className="product-name">{item.name}</Link>
                <small>{formatMoney(item.price, storeInfo.currency)}</small>
              </div>
              <div className="qty-row">
                <button type="button" className="qty-btn" onClick={() => setQty(item.id, item.qty - 1)}>−</button>
                <span>{item.qty}</span>
                <button type="button" className="qty-btn" onClick={() => setQty(item.id, item.qty + 1)}>+</button>
              </div>
              <strong className="cart-sum">{formatMoney(item.price * item.qty, storeInfo.currency)}</strong>
              <button type="button" className="btn-action delete" onClick={() => removeItem(item.id)} aria-label={`${item.name} — o'chirish`}>✕</button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Buyurtma</h3>
          <div className="summary-row"><span>Jami:</span><strong>{formatMoney(total, storeInfo.currency)}</strong></div>
          <Link to="/buyurtma" className="btn btn-primary btn-lg">Rasmiylashtirish</Link>
        </aside>
      </div>
    </>
  );
}

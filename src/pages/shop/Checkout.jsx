import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { createOrder } from '../../api/orders.js';
import { useCart } from '../../context/cartContext.js';
import { formatMoney } from '../../utils/format.js';
import EmptyState from '../../components/common/EmptyState.jsx';

export default function Checkout() {
  const { storeInfo } = useOutletContext();
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', phone: '+998' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [doneOrder, setDoneOrder] = useState(null);

  if (doneOrder) {
    return (
      <EmptyState icon="✅" title="Buyurtma qabul qilindi!">
        <p>Buyurtma raqami: <b>{doneOrder.orderNumber}</b></p>
        <p>Jami: <b>{formatMoney(doneOrder.total, storeInfo.currency)}</b>. Tez orada siz bilan bog'lanamiz.</p>
        <Link to="/katalog" className="btn btn-primary">Xaridni davom ettirish</Link>
      </EmptyState>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState icon="🛒" title="Savat bo'sh">
        <Link to="/katalog" className="btn btn-primary">Katalogga o'tish</Link>
      </EmptyState>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phone = form.phone.replace(/\s/g, '');
    if (form.name.trim().length < 2) return setError("Ismingizni kiriting (kamida 2 ta harf).");
    if (!/^\+998\d{9}$/.test(phone)) return setError("Telefon raqam +998901234567 ko'rinishida bo'lishi kerak.");

    setError('');
    setSubmitting(true);
    try {
      const { order } = await createOrder({
        customer: form.name.trim(),
        phone,
        source: 'sayt',
        items: items.map((i) => ({ productId: i.id, qty: i.qty })),
      });
      clearCart();
      setDoneOrder(order);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h1 className="page-title">Buyurtmani rasmiylashtirish</h1>
      <div className="cart-layout">
        <form className="card checkout-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="c-name">Ismingiz</label>
            <input id="c-name" type="text" value={form.name} placeholder="Masalan: Akmal"
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label htmlFor="c-phone">Telefon raqam</label>
            <input id="c-phone" type="tel" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
            {submitting ? 'Yuborilmoqda...' : 'Buyurtma berish'}
          </button>
        </form>

        <aside className="cart-summary">
          <h3>Buyurtma tarkibi</h3>
          {items.map((i) => (
            <div className="summary-row" key={i.id}>
              <span>{i.name} × {i.qty}</span>
              <span>{formatMoney(i.price * i.qty, storeInfo.currency)}</span>
            </div>
          ))}
          <div className="summary-row total"><span>Jami:</span><strong>{formatMoney(total, storeInfo.currency)}</strong></div>
        </aside>
      </div>
    </>
  );
}

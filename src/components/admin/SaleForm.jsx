export default function SaleForm({ products, currency, saleForm, setSaleForm, onSubmit }) {
  const change = (field) => (e) => setSaleForm({ ...saleForm, [field]: e.target.value });

  return (
    <div className="card form-panel">
      <h3>⚡ Tezkor Kassa (Sotish)</h3>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="s-product">Mahsulotni Tanlang</label>
          <select id="s-product" value={saleForm.productId} onChange={change('productId')} required>
            <option value="">-- Mahsulotni tanlang --</option>
            {products.map(p => (
              <option key={p.id} value={p.id} disabled={p.stock === 0}>
                {p.name} (Qoldiq: {p.stock} ta) - {p.sellPrice.toLocaleString()} {currency}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="s-customer">Xaridor Ismi / Raqami</label>
          <input id="s-customer" type="text" placeholder="Mijoz ismi"
            value={saleForm.customer} onChange={change('customer')} />
        </div>

        <div className="form-group">
          <label htmlFor="s-qty">Sotilayotgan Soni</label>
          <input id="s-qty" type="number" min="1" step="1"
            value={saleForm.qty} onChange={change('qty')} required />
        </div>

        <button type="submit" className="btn btn-success">✅ Sotuvni Tasdiqlash & Chek</button>
      </form>
    </div>
  );
}

export default function ProductTable({
  products, currency, lowStockAlert,
  searchTerm, onSearchChange, filterCat, onFilterChange,
  onEdit, onDelete,
}) {
  return (
    <div className="card table-panel">
      <div className="table-header-tools">
        <input type="text" className="search-box" aria-label="Tovar yoki brend qidirish"
          placeholder="🔎 Tovar yoki brend qidirish..." value={searchTerm}
          onChange={e => onSearchChange(e.target.value)} />
        <select value={filterCat} onChange={e => onFilterChange(e.target.value)} aria-label="Kategoriya bo'yicha filtr">
          <option value="Barchasi">Barcha Kategoriyalar</option>
          <option value="Zaryadlovchi">Zaryadlovchi</option>
          <option value="Kabel">Kabel</option>
          <option value="Simsiz">Simsiz</option>
          <option value="G'ilof">G'ilof</option>
          <option value="Himoya oynasi">Himoya oynasi</option>
        </select>
      </div>

      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Nomi & Brend</th>
              <th>Kategoriya</th>
              <th>Sotish Narxi</th>
              <th>Ombor</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 && (
              <tr><td colSpan="5" className="empty-note">Tovar topilmadi.</td></tr>
            )}
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  <strong>{p.name}</strong>
                  <span className="brand-tag">{p.brand}</span>
                </td>
                <td><span className="cat-badge">{p.category}</span></td>
                <td><b>{p.sellPrice.toLocaleString()}</b> {currency}</td>
                <td>
                  <span className={`stock-status ${p.stock <= lowStockAlert ? 'danger' : 'success'}`}>
                    {p.stock} dona
                  </span>
                </td>
                <td>
                  <button type="button" className="btn-action edit" onClick={() => onEdit(p)} aria-label={`${p.name} — tahrirlash`} title="Tahrirlash">✎</button>
                  <button type="button" className="btn-action delete" onClick={() => onDelete(p.id)} aria-label={`${p.name} — o'chirish`} title="O'chirish">✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

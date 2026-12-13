export default function ProductForm({ formData, setFormData, isEditing, currency, onSubmit, onCancel }) {
  const change = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  return (
    <div className="card form-panel">
      <h3>{isEditing ? "✏️ Tovarni Tahrirlash" : "➕ Yangi Tovar Kirim Qilish"}</h3>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="p-name">Tovar Nomi</label>
          <input id="p-name" type="text" placeholder="Masalan: 35W Dual USB-C Adapter"
            value={formData.name} onChange={change('name')} required />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="p-brand">Brend</label>
            <select id="p-brand" value={formData.brand} onChange={change('brand')}>
              <option value="Apple">Apple</option>
              <option value="Samsung">Samsung</option>
              <option value="Xiaomi">Xiaomi</option>
              <option value="Boshqa">Boshqa</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="p-category">Kategoriya</label>
            <select id="p-category" value={formData.category} onChange={change('category')}>
              <option value="Zaryadlovchi">Zaryadlovchi</option>
              <option value="Kabel">Kabel</option>
              <option value="Simsiz">Simsiz Zaryadlovchi</option>
              <option value="G'ilof">G'ilof</option>
              <option value="Himoya oynasi">Himoya oynasi</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="p-buy">Tannarxi ({currency})</label>
            <input id="p-buy" type="number" min="0" placeholder="Keltirilgan narxi"
              value={formData.buyPrice} onChange={change('buyPrice')} />
          </div>
          <div className="form-group">
            <label htmlFor="p-sell">Sotish Narxi ({currency})</label>
            <input id="p-sell" type="number" min="0" placeholder="Sotuv narxi"
              value={formData.sellPrice} onChange={change('sellPrice')} required />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="p-stock">Kirim Soni (Qoldiq)</label>
          <input id="p-stock" type="number" min="0" step="1" placeholder="10"
            value={formData.stock} onChange={change('stock')} required />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{isEditing ? "O'zgarishlarni Saqlash" : "Omborga Qo'shish"}</button>
          {isEditing && <button type="button" className="btn btn-secondary" onClick={onCancel}>Bekor qilish</button>}
        </div>
      </form>
    </div>
  );
}

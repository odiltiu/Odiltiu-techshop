import { useOutletContext } from 'react-router-dom';
import { updateSettings, resetData } from '../../api/settings.js';

export default function SettingsPage() {
  const { storeInfo, setStoreInfo, reload } = useOutletContext();

  const handleSave = async () => {
    try {
      const saved = await updateSettings({
        storeName: storeInfo.storeName,
        currency: storeInfo.currency,
        lowStockAlert: storeInfo.lowStockAlert,
      });
      setStoreInfo(saved);
      alert("Sozlamalar saqlandi.");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Barcha ma'lumotlar o'chib ketadi! Bosh holatga qaytarasizmi?")) return;
    try {
      await resetData();
      reload();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="tab-content">
      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h3>⚙️ Do'kon va Tizim Sozlamalari</h3>
        <div className="form-group">
          <label htmlFor="st-name">Do'kon Nomi</label>
          <input id="st-name" type="text" value={storeInfo.storeName}
            onChange={e => setStoreInfo({ ...storeInfo, storeName: e.target.value })} />
        </div>

        <div className="form-group">
          <label htmlFor="st-currency">Valyuta Belgisi</label>
          <input id="st-currency" type="text" value={storeInfo.currency}
            onChange={e => setStoreInfo({ ...storeInfo, currency: e.target.value })} />
        </div>

        <div className="form-group">
          <label htmlFor="st-limit">Ogohlantirish Qoldiq Chegarasi (Limit)</label>
          <input id="st-limit" type="number" min="0" value={storeInfo.lowStockAlert}
            onChange={e => setStoreInfo({ ...storeInfo, lowStockAlert: Number(e.target.value) })} />
        </div>

        <button type="button" className="btn btn-primary" style={{ marginTop: '20px' }} onClick={handleSave}>
          💾 Sozlamalarni Saqlash
        </button>
        <button type="button" className="btn btn-secondary"
          style={{ marginTop: '20px', marginLeft: '10px', background: '#ef4444', color: 'white' }}
          onClick={handleReset}>
          🗑️ Baza Ma'lumotlarini Tozalash
        </button>
      </div>
    </div>
  );
}

import { useOutletContext } from 'react-router-dom';

export default function AnalyticsPage() {
  const { products, storeInfo } = useOutletContext();

  const maxSold = Math.max(1, ...products.map(p => p.sold || 0));
  const lowStockProducts = products.filter(p => Number(p.stock) <= storeInfo.lowStockAlert);
  const bySold = products.slice().sort((a, b) => (b.sold || 0) - (a.sold || 0));

  return (
    <div className="tab-content">
      <div className="grid-2col">
        <div className="card">
          <h3>🔥 Eng Ko'p Sotilgan Tovarlar</h3>
          <div className="analytics-list">
            {bySold.map(p => (
              <div className="analytics-row" key={p.id}>
                <div>
                  <strong>{p.name}</strong>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${((p.sold || 0) / maxSold) * 100}%` }}></div>
                  </div>
                </div>
                <div className="analytics-val">{p.sold || 0} ta sotildi</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>⚠️ Qoldig'i Kamaygan Tovarlar Nazorati</h3>
          <div className="low-stock-list">
            {lowStockProducts.length === 0 && <p className="empty-note">Hamma tovarlar yetarli. 👍</p>}
            {lowStockProducts.map(p => (
              <div className="low-stock-card" key={p.id}>
                <div>
                  <strong>{p.name}</strong>
                  <p>Yetkazib beruvchiga buyurtma bering!</p>
                </div>
                <span className="badge-danger">{p.stock} ta qoldi</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

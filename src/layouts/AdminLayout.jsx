import { useState, useEffect } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { getProducts } from '../api/products.js';
import { getOrders } from '../api/orders.js';
import { getSettings } from '../api/settings.js';

const navClass = ({ isActive }) => `nav-item ${isActive ? 'active' : ''}`;

export default function AdminLayout() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [storeInfo, setStoreInfo] = useState({ storeName: "iStore Aksessuarlar", currency: "so'm", lowStockAlert: 5 });

  useEffect(() => {
    let ignore = false;

    Promise.all([getProducts(), getOrders(), getSettings()])
      .then(([productsData, ordersData, settingsData]) => {
        if (ignore) return;
        setProducts(productsData);
        setOrders(ordersData);
        setStoreInfo(settingsData);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const reload = () => {
    setError('');
    setLoading(true);
    setReloadKey((key) => key + 1);
  };

  if (loading) {
    return <div className="state-box"><p>Yuklanmoqda...</p></div>;
  }

  if (error) {
    return (
      <div className="state-box">
        <p>⚠️ {error}</p>
        <button type="button" className="btn btn-primary" onClick={reload}>Qayta urinish</button>
      </div>
    );
  }

  const totalStock = products.reduce((acc, p) => acc + Number(p.stock), 0);
  const totalStockValue = products.reduce((acc, p) => acc + Number(p.buyPrice) * Number(p.stock), 0);
  const totalRevenue = orders.reduce((acc, o) => acc + Number(o.total), 0);
  const lowStockCount = products.filter(p => Number(p.stock) <= storeInfo.lowStockAlert).length;

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-icon">⚡</span>
          <div>
            <h3>{storeInfo.storeName}</h3>
            <small>Admin Portal</small>
          </div>
        </div>

        <nav className="nav-menu">
          <NavLink to="/admin/ombor" className={navClass}>📦 Mahsulotlar Ombori</NavLink>
          <NavLink to="/admin/kassa" className={navClass}>🛒 Kassa & Sotuvlar ({orders.length})</NavLink>
          <NavLink to="/admin/statistika" className={navClass}>📊 Statistika & Hisobot</NavLink>
          <NavLink to="/admin/sozlamalar" className={navClass}>⚙️ Tizim Sozlamalari</NavLink>
          <Link to="/" className="nav-item">🌐 Saytga o'tish</Link>
        </nav>

        <div className="sidebar-footer">
          {lowStockCount > 0 && (
            <div className="alert-badge">
              ⚠️ <b>{lowStockCount} ta</b> tovar qoldig'i kam!
            </div>
          )}
        </div>
      </aside>

      <main className="main-viewport">
        <section className="kpi-grid">
          <div className="kpi-card">
            <span>Ombordagi Tovar</span>
            <h2>{totalStock} ta</h2>
            <small>{products.length} xil pozitsiya</small>
          </div>
          <div className="kpi-card">
            <span>Ombor Tannarxi</span>
            <h2>{totalStockValue.toLocaleString()} {storeInfo.currency}</h2>
            <small>Keltirilgan umumiy qiymat</small>
          </div>
          <div className="kpi-card revenue">
            <span>Umumiy Savdo</span>
            <h2>{totalRevenue.toLocaleString()} {storeInfo.currency}</h2>
            <small>{orders.length} ta chek amalga oshirildi</small>
          </div>
        </section>

        <Outlet context={{ products, setProducts, orders, setOrders, storeInfo, setStoreInfo, reload }} />
      </main>
    </div>
  );
}

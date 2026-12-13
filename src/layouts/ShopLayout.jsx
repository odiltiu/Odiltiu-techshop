import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { getSettings } from '../api/settings.js';
import Navbar from '../components/shop/Navbar.jsx';

export default function ShopLayout() {
  const [storeInfo, setStoreInfo] = useState({ storeName: 'iStore Aksessuarlar', currency: "so'm" });

  useEffect(() => {
    getSettings()
      .then(setStoreInfo)
      .catch(() => {});
  }, []);

  return (
    <div className="shop">
      <Navbar storeName={storeInfo.storeName} />
      <main className="shop-main">
        <Outlet context={{ storeInfo }} />
      </main>
      <footer className="shop-footer">
        © {new Date().getFullYear()} {storeInfo.storeName}. Buyurtma bergach, biz siz bilan bog'lanamiz.
      </footer>
    </div>
  );
}

import { Routes, Route, Navigate } from 'react-router-dom';
import ShopLayout from './layouts/ShopLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import Home from './pages/shop/Home.jsx';
import Catalog from './pages/shop/Catalog.jsx';
import ProductDetail from './pages/shop/ProductDetail.jsx';
import Cart from './pages/shop/Cart.jsx';
import Checkout from './pages/shop/Checkout.jsx';
import ProductsPage from './pages/admin/ProductsPage.jsx';
import OrdersPage from './pages/admin/OrdersPage.jsx';
import AnalyticsPage from './pages/admin/AnalyticsPage.jsx';
import SettingsPage from './pages/admin/SettingsPage.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<ShopLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/katalog" element={<Catalog />} />
        <Route path="/tovar/:id" element={<ProductDetail />} />
        <Route path="/savat" element={<Cart />} />
        <Route path="/buyurtma" element={<Checkout />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="ombor" replace />} />
        <Route path="ombor" element={<ProductsPage />} />
        <Route path="kassa" element={<OrdersPage />} />
        <Route path="statistika" element={<AnalyticsPage />} />
        <Route path="sozlamalar" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

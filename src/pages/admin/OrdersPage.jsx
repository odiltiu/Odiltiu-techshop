import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { createOrder } from '../../api/orders.js';
import SaleForm from '../../components/admin/SaleForm.jsx';
import OrdersTable from '../../components/admin/OrdersTable.jsx';

export default function OrdersPage() {
  const { products, setProducts, orders, setOrders, storeInfo } = useOutletContext();
  const [saleForm, setSaleForm] = useState({ productId: '', qty: 1, customer: '' });

  const handleSaleSubmit = async (e) => {
    e.preventDefault();
    const product = products.find(p => p.id === saleForm.productId);
    if (!product) return alert("Mahsulotni tanlang!");
    const qty = Number(saleForm.qty);
    if (!Number.isInteger(qty) || qty < 1) return alert("Soni kamida 1 ta butun son bo'lishi kerak.");
    if (product.stock < qty) return alert(`Omborda yetarli tovar yo'q! Qoldiq: ${product.stock}`);

    try {
      const { order, products: updated } = await createOrder({
        customer: saleForm.customer.trim() || "Oddiy Xaridor",
        source: 'kassa',
        items: [{ productId: product.id, qty }],
      });
      setProducts(products.map(p => updated.find(u => u.id === p.id) || p));
      setOrders([order, ...orders]);
      setSaleForm({ productId: '', qty: 1, customer: '' });
      alert("Sotuv muvaffaqiyatli amalga oshirildi!");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="tab-content">
      <div className="grid-2col">
        <SaleForm
          products={products}
          currency={storeInfo.currency}
          saleForm={saleForm}
          setSaleForm={setSaleForm}
          onSubmit={handleSaleSubmit}
        />
        <OrdersTable orders={orders} currency={storeInfo.currency} />
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { createProduct, updateProduct, deleteProduct } from '../../api/products.js';
import ProductForm from '../../components/admin/ProductForm.jsx';
import ProductTable from '../../components/admin/ProductTable.jsx';

const EMPTY_FORM = { name: '', brand: 'Apple', category: 'Zaryadlovchi', buyPrice: '', sellPrice: '', stock: '' };

export default function ProductsPage() {
  const { products, setProducts, storeInfo } = useOutletContext();

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCat, setFilterCat] = useState('Barchasi');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || formData.sellPrice === '' || formData.stock === '') return;
    const buyPrice = Number(formData.buyPrice || 0);
    const sellPrice = Number(formData.sellPrice);
    const stock = Number(formData.stock);
    if ([buyPrice, sellPrice, stock].some(n => !Number.isFinite(n) || n < 0) || !Number.isInteger(stock)) {
      alert("Narx va qoldiq manfiy bo'lmasligi, qoldiq butun son bo'lishi kerak.");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      brand: formData.brand,
      category: formData.category,
      buyPrice,
      sellPrice,
      stock,
    };

    try {
      if (editId !== null) {
        const saved = await updateProduct(editId, payload);
        setProducts(products.map(p => p.id === editId ? saved : p));
        setEditId(null);
      } else {
        const saved = await createProduct(payload);
        setProducts([saved, ...products]);
      }
      setFormData(EMPTY_FORM);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (p) => {
    setEditId(p.id);
    setFormData({ name: p.name, brand: p.brand, category: p.category, buyPrice: p.buyPrice, sellPrice: p.sellPrice, stock: p.stock });
  };

  const handleCancel = () => {
    setEditId(null);
    setFormData(EMPTY_FORM);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Mahsulotni o'chirishni tasdiqlaysizmi?")) return;
    try {
      await deleteProduct(id);
      setProducts(products.filter(p => p.id !== id));
      if (editId === id) handleCancel();
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredProducts = products.filter(p => {
    const search = searchTerm.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(search) || p.brand.toLowerCase().includes(search);
    const matchCat = filterCat === 'Barchasi' || p.category === filterCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="tab-content">
      <div className="grid-2col">
        <ProductForm
          formData={formData}
          setFormData={setFormData}
          isEditing={editId !== null}
          currency={storeInfo.currency}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
        <ProductTable
          products={filteredProducts}
          currency={storeInfo.currency}
          lowStockAlert={storeInfo.lowStockAlert}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterCat={filterCat}
          onFilterChange={setFilterCat}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

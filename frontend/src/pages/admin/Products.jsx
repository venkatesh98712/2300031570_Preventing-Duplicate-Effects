import React, { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../../services/productService';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { LoadingSpinner } from '../../components/LoadingSpinner';

export const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = () => {
    setLoading(true);
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        fetchProducts();
      } catch (err) {
        alert('Failed to delete product.');
        console.error(err);
      }
    }
  };

  if (loading) return <LoadingSpinner label="Loading products..." />;

  return (
    <div className="space-y-6 pb-12">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Admin Product Catalog</h1>
          <p className="text-xs text-slate-500">Manage grocery product listings and pricing</p>
        </div>
        <button className="bg-brand-600 text-white font-bold px-4 py-2 rounded-2xl text-xs flex items-center gap-1 shadow-md">
          <Plus className="w-4 h-4" /> Add New Product
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
            <tr>
              <th className="p-4">Product Name</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {products.length === 0 ? (
               <tr>
                 <td colSpan="4" className="text-center p-4 text-slate-500">No products found.</td>
               </tr>
            ) : products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-900 flex items-center gap-3">
                  <img src={p.imageUrl} alt="" className="w-8 h-8 rounded-lg object-cover" />
                  <span>{p.name}</span>
                </td>
                <td className="p-4 font-bold">₹{p.price?.toFixed(2)}</td>
                <td className="p-4 font-bold text-emerald-600">{p.stock} units</td>
                <td className="p-4 text-right space-x-2">
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(p.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-600"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

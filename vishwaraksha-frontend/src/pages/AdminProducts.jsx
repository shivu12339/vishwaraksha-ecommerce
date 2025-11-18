import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash2, Plus, Search } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { productService } from '../services/productService';
import { toast } from 'react-toastify';
import { getImageUrl } from "../utils/imageUrl";

const AdminProducts = () => {
  const navigate = useNavigate();
  const { products, fetchProducts } = useProducts();

  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Load products only ONCE (fixed dependency issue)
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      try {
        await fetchProducts(); // must be stable from useProducts()
      } catch {
        toast.error('Failed to fetch products');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => (mounted = false);
  }, []); // ❗ empty dependency → no infinite re-render

  // Filter products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return q
      ? products.filter((p) => p.name.toLowerCase().includes(q))
      : products;
  }, [searchQuery, products]);

  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await productService.deleteProduct(id);
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch {
      toast.error('Failed to delete product');
    }
  };

  // Toggle Stock
  const toggleStock = async (product) => {
    try {
      const updated = { ...product, inStock: !product.inStock };
      await productService.updateProduct(product.id, updated);
      toast.success('Stock updated successfully');
      fetchProducts();
    } catch {
      toast.error('Failed to update stock');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Manage Products</h1>
            <p className="text-gray-600">{products.length} products</p>
          </div>

          <button
            onClick={() => navigate('/admin/products/new')}
            className="flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            <Plus className="w-5 h-5" />
            <span>Add Product</span>
          </button>
        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" />
            <input
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* PRODUCTS TABLE */}
        <div className="bg-white rounded-lg shadow-md overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Category</th>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Price</th>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Stock</th>
                <th className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-gray-500">
                    Loading products...
                  </td>
                </tr>
              ) : filteredProducts.length ? (
                filteredProducts.map((product) => {
                  const firstImage = product.images?.length
                    ? getImageUrl(product.images[0])
                    : "https://via.placeholder.com/50";

                  return (
                    <tr key={product.id} className="hover:bg-gray-50">
                      {/* PRODUCT IMAGE + NAME */}
                      <td className="px-4 py-3 flex items-center whitespace-nowrap">
                        <img
                          src={firstImage}
                          alt={product.name}
                          className="w-12 h-12 rounded object-cover flex-shrink-0"
                          onError={(e) => (e.target.src = 'https://via.placeholder.com/50')}
                        />
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{product.name}</div>
                          <div className="text-xs text-gray-500">{product.weight}g</div>
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">
                          {product.category}
                        </span>
                      </td>

                      <td className="px-4 py-3 text-sm text-gray-900">₹{product.price}</td>

                      <td className="px-4 py-3">
                        <button
                          onClick={() => toggleStock(product)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            product.inStock
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </button>
                      </td>

                      <td className="px-4 py-3 flex space-x-2">
                        <button
                          onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Edit className="w-5 h-5" />
                        </button>

                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-gray-500">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AdminProducts;

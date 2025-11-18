import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import ProductList from '../components/product/ProductList';
import ProductFilter from '../components/product/ProductFilter';
import { useProducts } from '../hooks/useProducts';

const BACKEND_URL = "http://localhost:8082";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const { products, loading, filterByCategory, selectedCategory } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState('');

  useEffect(() => {
    const searchQuery = searchParams.get('search');

    // 🔥 FIX: convert images to full URL
    const formattedProducts = products.map((p) => ({
      ...p,
      images: p.images?.map((img) =>
        img.startsWith("http")
          ? img
          : `${BACKEND_URL}/${img}`
      ),
    }));

    let result = [...formattedProducts];

    // Filter by search query
    if (searchQuery) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      result = result.filter((product) => product.category === selectedCategory);
    }

    // Sort by price
    if (sortOrder === 'low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-to-low') {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, sortOrder, searchParams]);

  // Group products by category
  const groupedProducts = filteredProducts.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <PageLayout
      title="Our Products"
      subtitle="100% Natural & Chemical-Free Herbal Products"
    >
      <ProductFilter
        selectedCategory={selectedCategory}
        onCategoryChange={filterByCategory}
        onPriceSort={setSortOrder}
      />

      {Object.keys(groupedProducts).map((category) => (
        <div key={category} className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            {category}
          </h2>
          <ProductList products={groupedProducts[category]} loading={loading} />
        </div>
      ))}

      {filteredProducts.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No products found</p>
        </div>
      )}
    </PageLayout>
  );
};

export default ProductsPage;

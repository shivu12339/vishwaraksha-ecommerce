import React from 'react';
import ProductCard from './ProductCard';
import Loading from '../common/Loading';

const ProductList = ({ products, loading }) => {
  if (loading) return <Loading />;

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No products found</p>
      </div>
    );
  }

  return (
    // ✅ Two products per row on mobile, scaling up nicely
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;

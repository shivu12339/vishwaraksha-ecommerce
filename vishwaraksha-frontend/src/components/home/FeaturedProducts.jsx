import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../product/ProductCard';
import { useProducts } from '../../hooks/useProducts';
import Loading from '../common/Loading';

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const { products, loading } = useProducts();

  if (loading) return <Loading />;

  const validProducts = Array.isArray(products) ? products : [];
  const featuredProducts = validProducts.slice(0, 4);

  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Featured Products
        </h2>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-600">No products available</div>
        )}

        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/products')}
            className="bg-green-600 text-white px-6 py-2 text-sm rounded-md font-semibold hover:bg-green-700 transition"
          >
            View All Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;

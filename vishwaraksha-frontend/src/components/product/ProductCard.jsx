import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatCurrency, calculateDiscount } from '../../utils/helpers';
import { formatWeight } from '../../utils/formatters';

const BACKEND_URL = "http://localhost:8082";  // 🔥 IMPORTANT

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  // -----------------------------------------
  // FIXED IMAGE LOGIC
  // -----------------------------------------
  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0].startsWith("http")
        ? product.images[0]
        : `${BACKEND_URL}/${product.images[0]}`  // 🔥 final correct URL
      : `https://via.placeholder.com/300x300/90EE90/000000?text=${product.name}`;

  return (
    <div
      onClick={() => navigate(`/products/${product.id}`)}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer flex flex-col"
    >
      <div className="relative">
        <div className="h-48 sm:h-56 bg-gray-200 flex items-center justify-center overflow-hidden">

          {/* FIXED: display correct product image */}
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />

        </div>

        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-0.5 rounded-md text-xs font-semibold">
            {discount}% OFF
          </div>
        )}

        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-white text-gray-800 px-3 py-1.5 rounded-md text-sm font-bold">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col flex-grow">
        <h3 className="font-semibold text-sm sm:text-base mb-1 text-gray-800 line-clamp-2">
          {product.name}
        </h3>

        <p className="text-gray-600 text-xs mb-2 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-2">
          <div>
            <span className="text-green-600 font-semibold text-sm sm:text-base">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through ml-1">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500">{formatWeight(product.weight)}</span>
        </div>

        {product.rating && (
          <div className="flex items-center mb-2">
            <div className="flex text-yellow-400 text-sm">
              {[...Array(5)].map((_, i) => (
                <span key={i}>{i < Math.floor(product.rating) ? '★' : '☆'}</span>
              ))}
            </div>
            <span className="text-xs text-gray-600 ml-1">
              ({product.reviews || 0})
            </span>
          </div>
        )}

        <div className="flex gap-2 mt-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/products/${product.id}`);
            }}
            className="flex-1 border border-green-600 text-green-600 px-3 py-1.5 text-xs sm:text-sm rounded-md font-medium hover:bg-green-50 transition"
            disabled={!product.inStock}
          >
            View
          </button>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1 bg-green-600 text-white px-3 py-1.5 text-xs sm:text-sm rounded-md font-medium hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-1"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

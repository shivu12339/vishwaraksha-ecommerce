import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatCurrency, formatWeight } from '../../utils/helpers';

const ProductDetail = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  // Ensure product weight is never negative
  const safeWeight = product.weight > 0 ? product.weight : 0;

  // -----------------------
  // IMAGE HANDLING
  // -----------------------
  const images = (() => {
    if (product.images && product.images.length > 0) return product.images;
    if (product.imageUrl) return [product.imageUrl];
    if (product.imagePath) return [product.imagePath];
    if (product.image) return [product.image];
    return [`https://via.placeholder.com/600x600/90EE90/000000?text=${product.name}`];
  })();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/products')}
        className="flex items-center text-green-600 hover:text-green-700 mb-6"
      >
        <ChevronLeft className="w-5 h-5" />
        <span>Back to Products</span>
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Section */}
        <div>
          <div className="bg-gray-100 rounded-lg overflow-hidden mb-4">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-96 object-cover"
            />
          </div>

          <div className="grid grid-cols-4 gap-2">
            {images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`cursor-pointer border-2 rounded-lg overflow-hidden ${
                  selectedImage === idx ? 'border-green-600' : 'border-gray-200'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
                  className="w-full h-20 object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div>
          <div className="mb-4">
            <span className="text-sm text-green-600 font-medium">{product.category}</span>
          </div>

          <h1 className="text-3xl font-bold mb-4 text-gray-800">{product.name}</h1>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400 text-lg">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>{i < Math.floor(product.rating) ? '★' : '☆'}</span>
                ))}
              </div>
              <span className="text-gray-600 ml-2">
                {product.rating} ({product.reviews || 0} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-4xl font-bold text-green-600">
                {formatCurrency(product.price)}
              </span>

              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">
                    Save {formatCurrency(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>
            <p className="text-gray-600">Weight: {formatWeight(safeWeight)}</p>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-2">Description:</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Ingredients */}
          {product.ingredients && (
            <div className="mb-6">
              <h3 className="font-bold text-lg mb-2">Ingredients:</h3>
              <p className="text-gray-700">{product.ingredients}</p>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block font-bold mb-2">Quantity:</label>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border-2 rounded-lg flex items-center justify-center hover:bg-gray-100"
              >
                -
              </button>
              <span className="w-12 text-center font-bold text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 border-2 rounded-lg flex items-center justify-center hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
            </button>

            <button
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="w-full bg-blue-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Buy Now
            </button>

            <button className="w-full border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-lg font-semibold hover:bg-gray-50 transition flex items-center justify-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>Add to Wishlist</span>
            </button>
          </div>

          {/* Extra Info */}
          <div className="mt-6 space-y-2 text-sm text-gray-600">
            <p>✓ 100% Natural & Chemical-Free</p>
            <p>✓ Free Shipping on orders above ₹500</p>
            <p>✓ Cash on Delivery available</p>
            <p>✓ Easy Returns within 7 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

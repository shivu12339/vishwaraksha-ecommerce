import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/helpers';
import { formatWeight } from '../utils/formatters';
import PageLayout from '../components/layout/PageLayout';

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, clearCart, getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>

            <button
              onClick={() => navigate('/products')}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              Shop Now
            </button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Shopping Cart" subtitle={`${cart.length} items in your cart`}>
      <div className="max-w-screen-lg mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6">

        {/* Cart Items Section */}
        <div className="flex-1 w-full">
          <div className="bg-white rounded-lg shadow-md overflow-hidden w-full">

            {/* Header */}
            <div className="bg-gray-50 px-4 py-4 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800">Cart Items</h2>

              <button 
                onClick={clearCart} 
                className="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                Clear All
              </button>
            </div>

            {/* Cart Items */}
            <div className="divide-y">
              {cart.map((item) => (
                <div key={item.productId} className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:space-x-4">

                    {/* Product Image */}
                    <div className="w-full sm:w-24 h-24 bg-gray-100 rounded-lg overflow-hidden mb-4 sm:mb-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Content */}
                    <div className="flex-1 flex flex-col justify-between">

                      <div className="flex justify-between flex-col sm:flex-row sm:items-center">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>

                          <p className="text-sm text-gray-500 mt-1">
                            {formatWeight(item.weight)}
                          </p>

                          <p className="text-xl font-bold text-green-600 mt-2">
                            {formatCurrency(item.price)}
                          </p>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-red-500 hover:text-red-700 p-2 mt-2 sm:mt-0"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Quantity */}
                      <div className="mt-4 flex flex-col sm:flex-row sm:justify-between gap-3">

                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-gray-600 font-medium">Quantity:</span>

                          <div className="flex items-center border rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="px-3 py-2 hover:bg-gray-100"
                            >
                              <Minus className="w-4 h-4" />
                            </button>

                            <span className="px-4 py-2 font-semibold min-w-[3rem] text-center">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              className="px-3 py-2 hover:bg-gray-100"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Total */}
                        <div className="text-right w-full sm:w-auto">
                          <p className="text-sm text-gray-500">Item Total</p>
                          <p className="text-lg font-bold text-gray-800">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>

                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Summary */}
        <div className="flex-1 w-full lg:w-80">
          <div className="bg-white rounded-lg shadow-md p-6 w-full">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold">{formatCurrency(subtotal)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-semibold">
                  {shipping === 0 ? <span className="text-green-600">FREE</span> : formatCurrency(shipping)}
                </span>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">Total</span>
                  <span className="text-2xl font-bold text-green-600">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => navigate('/products')}
              className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 mt-3"
            >
              Continue Shopping
            </button>

          </div>
        </div>

      </div>
    </PageLayout>
  );
};

export default CartPage;

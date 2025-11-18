import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import CartSummary from '../components/cart/CartSummary';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { orderService } from '../services/orderService';
import {
  validateRequired,
  validatePhone,
  validatePinCode,
} from '../utils/validation';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: '',
    landmark: '',
    city: '',
    pinCode: '',
    paymentMethod: 'ONLINE',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // -------------------- HANDLE INPUT CHANGE --------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  // -------------------- VALIDATION --------------------
  const validate = () => {
    const newErrors = {};
    newErrors.name = validateRequired(formData.name, 'Name');
    newErrors.phone = validatePhone(formData.phone);
    newErrors.address = validateRequired(formData.address, 'Address');
    newErrors.landmark = validateRequired(formData.landmark, 'Landmark');
    newErrors.city = validateRequired(formData.city, 'City');
    newErrors.pinCode = validatePinCode(formData.pinCode);

    return Object.fromEntries(
      Object.entries(newErrors).filter(([_, v]) => v !== '')
    );
  };

  // -------------------- SUBMIT & CREATE ORDER --------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!user?.id) {
      setErrors({ submit: 'User not logged in.' });
      return;
    }

    if (cart.length === 0) {
      setErrors({ submit: 'Your cart is empty.' });
      return;
    }

    try {
      setLoading(true);

      // IMPORTANT FIX ⚠️ — use productId (NOT id)
      const items = cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      }));

      const totalAmount = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      const orderData = {
        userId: user.id,
        items,
        totalAmount,
        paymentMethod: formData.paymentMethod,
        address: formData.address,
        landmark: formData.landmark,
        city: formData.city,
        pinCode: formData.pinCode,
        phone: formData.phone,
      };

      await orderService.createOrder(orderData);

      clearCart();
      navigate('/order-success');

    } catch (error) {
      console.error('Order creation error:', error);
      setErrors({ submit: 'Failed to place order. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  // -------------------- EMPTY CART SCREEN --------------------
  if (cart.length === 0) {
    return (
      <PageLayout title="Checkout">
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
          <button
            onClick={() => navigate('/products')}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Continue Shopping
          </button>
        </div>
      </PageLayout>
    );
  }

  // -------------------- MAIN CHECKOUT PAGE --------------------
  return (
    <PageLayout title="Checkout">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 max-w-screen-lg mx-auto px-4 sm:px-6">

        {/* LEFT SIDE - ADDRESS FORM */}
        <div className="flex-1 w-full">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-lg shadow-lg p-6 w-full"
          >
            <h2 className="text-2xl font-bold mb-6">Delivery Information</h2>

            <div className="space-y-4">

              {/* Full Name */}
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Phone + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Address *
                </label>
                <textarea
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 resize-none"
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>

              {/* Landmark */}
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Landmark *
                </label>
                <input
                  type="text"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleChange}
                  placeholder="e.g., Near Bus Stand"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                />
                {errors.landmark && (
                  <p className="text-red-500 text-sm mt-1">{errors.landmark}</p>
                )}
              </div>

              {/* City + PIN */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* City */}
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                  {errors.city && (
                    <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                  )}
                </div>

                {/* PIN */}
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    name="pinCode"
                    value={formData.pinCode}
                    onChange={handleChange}
                    maxLength={6}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                  {errors.pinCode && (
                    <p className="text-red-500 text-sm mt-1">{errors.pinCode}</p>
                  )}
                </div>

              </div>

              {/* Payment */}
              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Payment Method
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="ONLINE">Online Payment</option>
                </select>
              </div>

            </div>

            {/* Submit Error */}
            {errors.submit && (
              <p className="text-red-500 text-center mt-4">{errors.submit}</p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>

        {/* RIGHT SIDE - CART SUMMARY */}
        <div className="flex-1 w-full bg-white rounded-lg shadow-lg p-6 mt-6 lg:mt-0">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          <CartSummary />
        </div>

      </div>
    </PageLayout>
  );
};

export default CheckoutPage;

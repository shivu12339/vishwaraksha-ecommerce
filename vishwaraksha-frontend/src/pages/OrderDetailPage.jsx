import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, MapPin, CreditCard, Download, Phone } from 'lucide-react';
import { orderService } from '../services/orderService';
import { formatCurrency, getProductImageUrl } from '../utils/helpers';
import { toast } from 'react-toastify';
import PageLayout from '../components/layout/PageLayout';
import Loading from '../components/common/Loading';

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const data = await orderService.getOrderById(id);
      setOrder(data);
    } catch (error) {
      toast.error('Order not found');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (order) {
      orderService.downloadOrderPDF(order);
      toast.success('Downloading invoice...');
    }
  };

  const handleCancel = async () => {
    if (!window.confirm('Cancel this order?')) return;

    try {
      await orderService.cancelOrder(id);
      toast.success('Order cancelled');
      navigate('/orders');
    } catch (error) {
      toast.error('Cannot cancel order');
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <Loading fullScreen />
      </PageLayout>
    );
  }

  if (!order) {
    return (
      <PageLayout>
        <div className="max-w-2xl mx-auto text-center py-16">
          <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Order Not Found</h2>
          <button
            onClick={() => navigate('/orders')}
            className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
          >
            Back to Orders
          </button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/orders')}
          className="flex items-center text-green-600 hover:text-green-700 mb-6 font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to My Orders
        </button>

        {/* Order Header Card */}
        <div className="bg-gradient-to-br from-green-600 to-blue-600 text-white rounded-2xl p-8 mb-6 shadow-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-green-100 mb-2">Order Placed</p>
              <p className="text-2xl font-bold mb-1">
                {new Date(order.orderDate).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
              <p className="text-green-100">Order #{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-green-100 mb-2">Order Total</p>
              <p className="text-4xl font-bold">{formatCurrency(order.totalAmount)}</p>
              <span className="inline-block mt-3 px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-semibold">
                {order.status}
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition"
            >
              <Download className="w-5 h-5" />
              Download Invoice
            </button>

            {(order.status === 'PENDING' || order.status === 'CONFIRMED') && (
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600 transition"
              >
                Cancel Order
              </button>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Order Items */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Package className="w-6 h-6 text-green-600 mr-2" />
                Your Items
              </h2>
              
              <div className="space-y-4">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex gap-4 pb-4 border-b last:border-0">
                    <img
                      src={getProductImageUrl(item.product?.image)}
                      alt={item.product?.name}
                      className="w-24 h-24 rounded-xl object-cover border-2 border-gray-200"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg mb-1">
                        {item.product?.name}
                      </h3>
                      <p className="text-gray-600 mb-2">Qty: {item.quantity}</p>
                      <p className="font-semibold text-green-600">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="mt-6 pt-4 border-t-2 border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-800">Total</span>
                  <span className="text-3xl font-bold text-green-600">
                    {formatCurrency(order.totalAmount)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery & Payment Info */}
          <div className="space-y-6">
            {/* Delivery Address */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center text-lg">
                <MapPin className="w-5 h-5 text-green-600 mr-2" />
                Delivery To
              </h3>
              <div className="text-gray-700 space-y-1">
                <p className="font-medium">{order.deliveryAddress}</p>
                <p>{order.deliveryCity}, {order.deliveryPinCode}</p>
                <p className="flex items-center mt-3">
                  <Phone className="w-4 h-4 mr-2 text-gray-500" />
                  {order.deliveryPhone}
                </p>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center text-lg">
                <CreditCard className="w-5 h-5 text-green-600 mr-2" />
                Payment
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Method</p>
                  <p className="font-semibold text-gray-800">{order.paymentMethod}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-semibold text-gray-800">
                    {order.paymentStatus || 'PENDING'}
                  </p>
                </div>
              </div>
            </div>

            {/* Help */}
            <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
              <p className="font-semibold text-blue-900 mb-2">Need Help?</p>
              <p className="text-sm text-blue-800 mb-3">
                Contact us for order support
              </p>
              <button className="text-blue-600 font-semibold hover:text-blue-700">
                Contact Support →
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default OrderDetailPage;

import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, Package, Download, ArrowRight } from 'lucide-react';
import { orderService } from '../services/orderService';
import { formatCurrency, getProductImageUrl } from '../utils/helpers';
import PageLayout from '../components/layout/PageLayout';
import Loading from '../components/common/Loading';

const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) {
      fetchOrderDetails();
    } else {
      setLoading(false);
    }
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const data = await orderService.getOrderById(orderId);
      setOrder(data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadInvoice = () => {
    if (order) {
      orderService.downloadOrderPDF(order);
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <Loading fullScreen />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Success Animation */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-green-600 rounded-full mb-6 animate-bounce">
              <CheckCircle className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Order Placed Successfully! 🎉
            </h1>
            <p className="text-gray-600 text-lg">
              Thank you for your purchase! Your order has been confirmed.
            </p>
          </div>

          {/* Order Details Card */}
          {order && (
            <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
              <div className="flex items-center justify-between mb-6 pb-6 border-b">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Order Number</p>
                  <h2 className="text-3xl font-bold text-gray-800">#{order.id}</h2>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Order Total</p>
                  <p className="text-3xl font-bold text-green-600">
                    {formatCurrency(order.totalAmount)}
                  </p>
                </div>
              </div>

              {/* Order Info */}
              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Package className="w-5 h-5 text-green-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Estimated Delivery</p>
                    <p className="text-gray-600">
                      Your order will be delivered within 3-5 business days
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    <strong>What's Next?</strong> We'll send you a confirmation email with order details. 
                    You can track your order status from the "My Orders" page.
                  </p>
                </div>
              </div>

              {/* Order Items Summary */}
              <div className="mb-6">
                <h3 className="font-bold text-gray-800 mb-3">Order Items</h3>
                <div className="space-y-2">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gray-200 rounded overflow-hidden">
                          <img
                            src={getProductImageUrl(item.product?.image)}
                            alt={item.product?.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{item.product?.name}</p>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-gray-800">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-bold text-gray-800 mb-2">Delivery Address</h3>
                <p className="text-gray-700">{order.deliveryAddress}</p>
                <p className="text-gray-700">{order.deliveryCity}, {order.deliveryPinCode}</p>
                <p className="text-gray-700">Phone: {order.deliveryPhone}</p>
              </div>

              {/* Payment Method */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-bold text-gray-800 mb-2">Payment Method</h3>
                <p className="text-gray-700">{order.paymentMethod}</p>
              </div>
            </div>
          )}

          {/* No Order ID provided */}
          {!order && !loading && (
            <div className="bg-white rounded-lg shadow-xl p-8 text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Order Information Not Available
              </h2>
              <p className="text-gray-600 mb-6">
                We couldn't find the order details. Please check your orders page.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate('/orders')}
              className="flex-1 flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              <Package className="w-5 h-5" />
              <span>View My Orders</span>
            </button>

            {order && (
              <button
                onClick={handleDownloadInvoice}
                className="flex-1 flex items-center justify-center space-x-2 border-2 border-green-600 text-green-600 px-6 py-4 rounded-lg font-semibold hover:bg-green-50 transition"
              >
                <Download className="w-5 h-5" />
                <span>Download Invoice</span>
              </button>
            )}

            <button
              onClick={() => navigate('/products')}
              className="flex-1 flex items-center justify-center space-x-2 border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">
              Need help? Contact us at{' '}
              <a href="mailto:vishwararaksha.com@gmail.com" className="text-green-600 hover:underline">
                vishwararaksha.com@gmail.com
              </a>
              {' '}or call{' '}
              <a href="tel:7019327963" className="text-green-600 hover:underline">
                7019327963
              </a>
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default OrderSuccessPage;

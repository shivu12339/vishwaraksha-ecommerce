import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Clock, Truck, CheckCircle, XCircle } from 'lucide-react';
import { orderService } from '../services/orderService';
import { formatCurrency } from '../utils/helpers';
import { toast } from 'react-toastify';
import PageLayout from '../components/layout/PageLayout';
import Loading from '../components/common/Loading';

const OrdersPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await orderService.getOrders();
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to load orders');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewOrder = (orderId) => {
    navigate(`/orders/${orderId}`);
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Cancel this order?')) return;

    try {
      await orderService.cancelOrder(orderId);
      toast.success('Order cancelled');
      fetchOrders();
    } catch (error) {
      toast.error('Cannot cancel order');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'CONFIRMED':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'SHIPPED':
        return <Truck className="w-5 h-5 text-purple-500" />;
      case 'DELIVERED':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'CANCELLED':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <PageLayout title="My Orders">
        <Loading />
      </PageLayout>
    );
  }

  if (orders.length === 0) {
    return (
      <PageLayout title="My Orders">
        <div className="max-w-2xl mx-auto text-center py-16">
          <Package className="w-32 h-32 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">No Orders Yet</h2>
          <p className="text-gray-600 mb-8">Start shopping to place your first order!</p>
          <button
            onClick={() => navigate('/products')}
            className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition text-lg"
          >
            Start Shopping
          </button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="My Orders" subtitle={`You have ${orders.length} order(s)`}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-100 hover:border-green-200 transition"
            >
              {/* Order Card Header */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 px-6 py-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Order Placed</p>
                    <p className="font-semibold text-gray-800">
                      {new Date(order.orderDate).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Order Total</p>
                    <p className="text-2xl font-bold text-green-600">
                      {formatCurrency(order.totalAmount)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Card Body */}
              <div className="px-6 py-5">

                {/* Order ID and Status */}
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
                    <p className="text-lg font-bold text-gray-800">#{order.id}</p>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50">
                    {getStatusIcon(order.status)}
                    <span className="font-semibold text-gray-700">{order.status}</span>
                  </div>
                </div>

                {/* Items Preview */}
                <div className="mb-5">
                  <p className="text-sm text-gray-600 mb-3">
                    {order.items?.length || 0} item(s) in this order
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

                    {order.items?.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="relative group">

                        <img
                          src={
                            item.product?.image ||
                            "https://via.placeholder.com/300x300?text=No+Image"
                          }
                          alt={item.product?.name}
                          className="w-full h-20 object-cover rounded-lg border-2 border-gray-200 group-hover:border-green-400 transition"
                        />

                        {item.quantity > 1 && (
                          <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                            x{item.quantity}
                          </span>
                        )}
                      </div>
                    ))}

                  </div>
                </div>

                {/* Status Messages */}
                {order.status === 'SHIPPED' && (
                  <div className="mb-4 p-4 bg-purple-50 border-l-4 border-purple-500 rounded">
                    <p className="text-sm text-purple-800 font-medium">
                      🚚 On the way! Expected delivery in 2-3 days
                    </p>
                  </div>
                )}

                {order.status === 'DELIVERED' && (
                  <div className="mb-4 p-4 bg-green-50 border-l-4 border-green-500 rounded">
                    <p className="text-sm text-green-800 font-medium">
                      ✅ Delivered! Hope you loved it
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={() => handleViewOrder(order.id)}
                    className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition"
                  >
                    View Details
                  </button>

                  {(order.status === 'PENDING' || order.status === 'CONFIRMED') && (
                    <button
                      onClick={() => handleCancelOrder(order.id)}
                      className="px-6 py-3 border-2 border-red-400 text-red-600 rounded-xl font-semibold hover:bg-red-50 transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default OrdersPage;

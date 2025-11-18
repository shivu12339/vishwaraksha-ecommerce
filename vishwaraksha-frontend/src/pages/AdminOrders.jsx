import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, User, MapPin, CreditCard, Download, Printer, Edit } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/helpers';
import { toast } from 'react-toastify';
import PageLayout from '../../components/layout/PageLayout';
import Loading from '../../components/common/Loading';

const AdminOrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    fetchOrderDetail();
  }, [id]);

  const fetchOrderDetail = async () => {
    try {
      setLoading(true);
      const data = await orderService.getOrderById(id);

      // Ensure data is an object, otherwise fallback to null
      if (data && typeof data === 'object') {
        setOrder(data);
        setNewStatus(data.status || 'PENDING'); // fallback if status is missing
      } else {
        setOrder(null);
        setNewStatus('');
        toast.error('Order not found or invalid data');
      }
    } catch (error) {
      console.error('Error fetching order:', error);
      toast.error('Failed to load order details');
      setOrder(null);
      setNewStatus('');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (!order) return;
    if (newStatus === order.status) {
      toast.info('Status unchanged');
      return;
    }

    try {
      setUpdating(true);
      await orderService.updateOrderStatus(id, newStatus);
      toast.success('Order status updated successfully');
      fetchOrderDetail();
    } catch (error) {
      toast.error('Failed to update status');
      console.error('Error:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleDownloadInvoice = () => {
    if (!order) return;
    orderService.downloadOrderPDF(order);
    toast.success('Downloading invoice...');
  };

  const handlePrint = () => {
    window.print();
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      CONFIRMED: 'bg-blue-100 text-blue-800 border-blue-200',
      SHIPPED: 'bg-purple-100 text-purple-800 border-purple-200',
      DELIVERED: 'bg-green-100 text-green-800 border-green-200',
      CANCELLED: 'bg-red-100 text-red-800 border-red-200',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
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
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Order Not Found</h2>
            <button
              onClick={() => navigate('/admin/orders')}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            >
              Back to Orders
            </button>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/admin/orders')}
            className="flex items-center text-green-600 hover:text-green-700"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Orders
          </button>

          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-2 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              <Printer className="w-5 h-5" />
              <span>Print</span>
            </button>
            <button
              onClick={handleDownloadInvoice}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Download className="w-5 h-5" />
              <span>Download Invoice</span>
            </button>
          </div>
        </div>

        {/* Order Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Order #{order.id}
              </h1>
              <p className="text-gray-600">
                Placed on {new Date(order.orderDate).toLocaleString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
            <div className="text-right mt-4 md:mt-0">
              <p className="text-sm text-gray-600 mb-1">Total Amount</p>
              <p className="text-4xl font-bold text-green-600">
                {formatCurrency(order.totalAmount)}
              </p>
            </div>
          </div>
        </div>

        {/* Status Update Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <Edit className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">Update Order Status</h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Status
              </label>
              <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Status
              </label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="SHIPPED">Shipped</option>
                <option value="DELIVERED">Delivered</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>

            <div className="flex-shrink-0 self-end">
              <button
                onClick={handleStatusUpdate}
                disabled={updating || newStatus === order.status}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {updating ? 'Updating...' : 'Update Status'}
              </button>
            </div>
          </div>
        </div>

        {/* Order Items and Sidebar */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Order Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Order Items</h2>
              <div className="space-y-4">
                {Array.isArray(order.items) && order.items.length > 0 ? (
                  order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-4 pb-4 border-b last:border-b-0">
                      <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                        <img
                          src={item.product?.image || 'https://via.placeholder.com/100'}
                          alt={item.product?.name || 'Product'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{item.product?.name || 'Product'}</h3>
                        <p className="text-sm text-gray-600">SKU: {item.product?.id || 'N/A'}</p>
                        <p className="text-sm text-gray-600">
                          {formatCurrency(item.price || 0)} × {item.quantity || 0}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-800">
                          {formatCurrency((item.price || 0) * (item.quantity || 0))}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600">No items in this order.</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar (Customer, Delivery, Payment) */}
          {/* Keep your existing sidebar code, no changes needed as it's already safe */}
          {/* Just make sure to access optional chaining: order.user?.name, etc. */}
        </div>
      </div>
    </PageLayout>
  );
};

export default AdminOrderDetailPage;

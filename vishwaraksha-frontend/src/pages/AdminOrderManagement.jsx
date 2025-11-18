// ============================================
// FILE: src/pages/admin/AdminOrdersPage.jsx
// ADDED: Bulk Actions (Select, Update, Download Selected Orders)
// ============================================

import React, { useState, useEffect } from 'react';
import { Package, Download, Filter, Search, Eye, CheckCircle } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/helpers';
import { toast } from 'react-toastify';
import PageLayout from '../../components/layout/PageLayout';
import Loading from '../../components/common/Loading';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');
  const [selectedOrders, setSelectedOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    if (Array.isArray(orders)) filterOrders();
  }, [orders, searchTerm, statusFilter, dateFrom, dateTo, sortBy]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getAllOrdersList();

      let ordersArray = [];
      if (Array.isArray(data)) ordersArray = data;
      else if (data?.content) ordersArray = data.content;
      else if (data?.data) ordersArray = data.data;
      else if (data?.orders) ordersArray = data.orders;

      setOrders(ordersArray);
      if (ordersArray.length === 0) toast.info('No orders found');
    } catch (error) {
      toast.error('Failed to fetch orders');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const filterOrders = () => {
    let filtered = [...orders];

    if (searchTerm.trim()) {
      const s = searchTerm.toLowerCase();
      filtered = filtered.filter(o =>
        o.id?.toString().includes(s) ||
        o.user?.name?.toLowerCase().includes(s) ||
        o.user?.email?.toLowerCase().includes(s) ||
        o.deliveryPhone?.includes(s)
      );
    }

    if (statusFilter !== 'ALL') filtered = filtered.filter(o => o.status === statusFilter);

    if (dateFrom) filtered = filtered.filter(o => new Date(o.orderDate) >= new Date(dateFrom));
    if (dateTo) filtered = filtered.filter(o => new Date(o.orderDate) <= new Date(dateTo + 'T23:59:59'));

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date-asc': return new Date(a.orderDate) - new Date(b.orderDate);
        case 'amount-desc': return (b.totalAmount || 0) - (a.totalAmount || 0);
        case 'amount-asc': return (a.totalAmount || 0) - (b.totalAmount || 0);
        default: return new Date(b.orderDate) - new Date(a.orderDate);
      }
    });

    setFilteredOrders(filtered);
  };

  // ===== Bulk Selection Logic =====
  const toggleSelectOrder = (orderId) => {
    setSelectedOrders(prev =>
      prev.includes(orderId) ? prev.filter(id => id !== orderId) : [...prev, orderId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map(o => o.id));
    }
  };

  const handleBulkStatusChange = async (newStatus) => {
    if (selectedOrders.length === 0) {
      toast.warning('Select at least one order');
      return;
    }
    try {
      for (let id of selectedOrders) {
        await orderService.updateOrderStatus(id, newStatus);
      }
      toast.success(`Updated ${selectedOrders.length} orders to ${newStatus}`);
      fetchOrders();
      setSelectedOrders([]);
    } catch (error) {
      toast.error('Failed to update selected orders');
    }
  };

  const handleBulkDownload = () => {
    if (selectedOrders.length === 0) {
      toast.warning('Select at least one order');
      return;
    }
    const selectedData = filteredOrders.filter(o => selectedOrders.includes(o.id));
    const filename = `selected_orders_${new Date().toISOString().split('T')[0]}.pdf`;
    orderService.downloadOrdersPDF(selectedData, filename);
    toast.success(`Downloading ${selectedOrders.length} orders...`);
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      CONFIRMED: 'bg-blue-100 text-blue-800',
      SHIPPED: 'bg-purple-100 text-purple-800',
      DELIVERED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) return <PageLayout title="Order Management"><Loading fullScreen /></PageLayout>;

  return (
    <PageLayout title="Order Management" subtitle="Manage all customer orders">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Bulk Actions Bar */}
        {selectedOrders.length > 0 && (
          <div className="flex justify-between items-center bg-green-50 border border-green-300 rounded-lg p-4 mb-4">
            <p className="text-sm font-medium text-green-700">
              {selectedOrders.length} orders selected
            </p>
            <div className="flex items-center space-x-3">
              <select
                onChange={(e) => handleBulkStatusChange(e.target.value)}
                className="px-3 py-1 border rounded-lg text-sm focus:ring-2 focus:ring-green-500"
                defaultValue=""
              >
                <option value="" disabled>Change Status</option>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="SHIPPED">Shipped</option>
                <option value="DELIVERED">Delivered</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
              <button
                onClick={handleBulkDownload}
                className="flex items-center bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
              >
                <Download className="w-4 h-4 mr-1" />
                Download Selected
              </button>
            </div>
          </div>
        )}

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedOrders.length === filteredOrders.length && filteredOrders.length > 0}
                      onChange={toggleSelectAll}
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => toggleSelectOrder(order.id)}
                      />
                    </td>
                    <td className="px-6 py-4">#{order.id}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-900">{order.user?.name}</p>
                      <p className="text-sm text-gray-500">{order.user?.email}</p>
                    </td>
                    <td className="px-6 py-4">{new Date(order.orderDate).toLocaleDateString('en-IN')}</td>
                    <td className="px-6 py-4 text-green-600 font-bold">{formatCurrency(order.totalAmount)}</td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-semibold px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => window.open(`/orders/${order.id}`, '_blank')}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => orderService.downloadOrderPDF(order)}
                          className="text-green-600 hover:text-green-800"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default AdminOrdersPage;

import api from '../api/axiosConfig';
import { pdfService } from './pdfService';

class OrderService {
  // ============================================
  // USER ORDER ENDPOINTS
  // ============================================

  async getOrders() {
    try {
      const userId = localStorage.getItem('userId') || 1;
      const response = await api.get(`/orders/user/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user orders:', error);
      throw error;
    }
  }

  async getOrderById(id) {
    try {
      const response = await api.get(`/orders/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order by ID:', error);
      throw error;
    }
  }

  async getOrderSummary(id) {
    try {
      const response = await api.get(`/orders/${id}/summary`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order summary:', error);
      throw error;
    }
  }

  async createOrder(orderData) {
    try {
      const response = await api.post('/orders', orderData);
      return response.data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  async cancelOrder(id) {
    try {
      const response = await api.put(`/orders/${id}/cancel`);
      return response.data;
    } catch (error) {
      console.error('Error cancelling order:', error);
      throw error;
    }
  }
    async getUserOrders(userId) {
  return this.getOrders(userId);
}

  // ============================================
  // ADMIN ORDER ENDPOINTS
  // ============================================

  /**
   * Get all orders (Admin only) - always returns an array
   */
  async getAllOrders(filters = {}) {
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.page !== undefined) params.append('page', filters.page);
      if (filters.size !== undefined) params.append('size', filters.size);

      const response = await api.get(`/admin/orders?${params.toString()}`);
      // Ensure we always return an array for orders
      const data = response.data;
      return Array.isArray(data) ? data : data.content || [];
    } catch (error) {
      console.error('Error fetching all orders:', error);
      throw error;
    }
  }

  async getAllOrdersList() {
    try {
      const response = await api.get('/admin/orders/all');
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching order list:', error);
      throw error;
    }
  }

  async updateOrderStatus(orderId, status) {
    try {
      const response = await api.put(`/admin/orders/${orderId}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  }

  async getOrderStatistics() {
    try {
      const response = await api.get('/admin/orders/statistics');
      return response.data;
    } catch (error) {
      console.error('Error fetching order stats:', error);
      throw error;
    }
  }

  async getOrdersByDateRange(startDate, endDate) {
    try {
      const response = await api.get('/admin/orders/date-range', {
        params: { startDate, endDate },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching orders by date range:', error);
      throw error;
    }
  }

  // ============================================
  // PDF DOWNLOAD METHODS
  // ============================================

  downloadOrderPDF(order) {
    try {
      pdfService.generateOrderPDF(order);
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw error;
    }
  }

  downloadOrdersPDF(orders, filename = 'orders.pdf') {
    try {
      pdfService.generateBulkOrdersPDF(orders, filename);
    } catch (error) {
      console.error('Error generating bulk PDF:', error);
      throw error;
    }
  }

  // ============================================
  // EXPORT TO CSV
  // ============================================

  exportOrdersToCSV(orders, filename = 'orders.csv') {
    try {
      const headers = [
        'Order ID',
        'Date',
        'Customer',
        'Email',
        'Phone',
        'Amount',
        'Payment Method',
        'Status'
      ];

      const csvContent = [
        headers.join(','),
        ...orders.map(order => [
          order.id,
          new Date(order.orderDate).toLocaleDateString('en-IN'),
          order.user?.name || 'N/A',
          order.user?.email || 'N/A',
          order.deliveryPhone,
          order.totalAmount,
          order.paymentMethod,
          order.status
        ].join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);

      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error exporting CSV:', error);
      throw error;
    }
  }

  // ============================================
  // HELPER METHODS
  // ============================================

  formatOrderData(formData, cartItems) {
    return {
      userId: formData.userId,
      items: cartItems.map(item => ({
        productId: item.id || item.productId,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: this.calculateTotal(cartItems),
      paymentMethod: formData.paymentMethod,
      deliveryAddress: formData.deliveryAddress,
      deliveryCity: formData.deliveryCity,
      deliveryPinCode: formData.deliveryPinCode,
      deliveryPhone: formData.deliveryPhone
    };
  }

  calculateTotal(items) {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getStatusColor(status) {
    const colors = {
      PENDING: 'yellow',
      CONFIRMED: 'blue',
      SHIPPED: 'purple',
      DELIVERED: 'green',
      CANCELLED: 'red'
    };
    return colors[status] || 'gray';
  }

  getStatusIcon(status) {
    const icons = {
      PENDING: 'clock',
      CONFIRMED: 'check-circle',
      SHIPPED: 'truck',
      DELIVERED: 'check-circle',
      CANCELLED: 'x-circle'
    };
    return icons[status] || 'package';
  }

  canCancelOrder(order) {
    return ['PENDING', 'CONFIRMED'].includes(order.status);
  }

  canRateOrder(order) {
    return order.status === 'DELIVERED';
  }
}

export const orderService = new OrderService();

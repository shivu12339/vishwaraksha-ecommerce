import api from '../api/client'; // Your axios instance

export const adminOrderService = {
  /**
   * Get all orders with optional filters
   */
  getAllOrders: async (status = null, search = null) => {
    try {
      const params = new URLSearchParams();
      if (status && status !== 'ALL') {
        params.append('status', status);
      }
      if (search) {
        params.append('search', search);
      }
      
      const response = await api.get(`/admin/orders?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  },

  /**
   * Get order by ID
   */
  getOrderById: async (orderId) => {
    try {
      const response = await api.get(`/admin/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  },

  /**
   * Update order status
   */
  updateOrderStatus: async (orderId, status) => {
    try {
      const response = await api.put(`/admin/orders/${orderId}/status`, { 
        status 
      });
      return response.data;
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  },

  /**
   * Update payment status
   */
  updatePaymentStatus: async (orderId, paymentStatus) => {
    try {
      const response = await api.put(`/admin/orders/${orderId}/payment-status`, { 
        paymentStatus 
      });
      return response.data;
    } catch (error) {
      console.error('Error updating payment status:', error);
      throw error;
    }
  },

  /**
   * Cancel order
   */
  cancelOrder: async (orderId, reason) => {
    try {
      const response = await api.put(`/admin/orders/${orderId}/cancel`, { 
        reason 
      });
      return response.data;
    } catch (error) {
      console.error('Error cancelling order:', error);
      throw error;
    }
  },

  /**
   * Download invoice
   */
  downloadInvoice: async (orderId) => {
    try {
      const response = await api.get(`/admin/orders/${orderId}/invoice`, {
        responseType: 'blob'
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${orderId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      return response.data;
    } catch (error) {
      console.error('Error downloading invoice:', error);
      throw error;
    }
  },

  /**
   * Get order statistics
   */
  getOrderStats: async () => {
    try {
      const response = await api.get('/admin/orders/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching order stats:', error);
      throw error;
    }
  },

  /**
   * Bulk update order status
   */
  bulkUpdateStatus: async (orderIds, status) => {
    try {
      const response = await api.put('/admin/orders/bulk-update', {
        orderIds,
        status
      });
      return response.data;
    } catch (error) {
      console.error('Error bulk updating orders:', error);
      throw error;
    }
  },

  /**
   * Export orders to CSV
   */
  exportOrders: async (filters = {}) => {
    try {
      const params = new URLSearchParams(filters);
      const response = await api.get(`/admin/orders/export?${params.toString()}`, {
        responseType: 'blob'
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `orders-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      return response.data;
    } catch (error) {
      console.error('Error exporting orders:', error);
      throw error;
    }
  }
};
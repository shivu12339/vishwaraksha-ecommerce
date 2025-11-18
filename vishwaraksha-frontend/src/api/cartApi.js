import axiosInstance from './axiosConfig';

export const cartApi = {

  // ----------------------------------------
  // GET USER CART
  // ----------------------------------------
  getCart: async () => {
    try {
      const response = await axiosInstance.get('/cart');
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching cart:', error);
      throw error;
    }
  },

  // ----------------------------------------
  // ADD ITEM TO CART
  // ----------------------------------------
  addToCart: async (productId, quantity = 1) => {
    try {
      if (!productId) {
        console.error("❌ addToCart: productId is missing");
        return;
      }

      const response = await axiosInstance.post('/cart/add', {
        productId,
        quantity,
      });

      return response.data;

    } catch (error) {
      console.error('❌ Error adding to cart:', error.response?.data || error);
      throw error;
    }
  },

  // ----------------------------------------
  // UPDATE CART ITEM QUANTITY
  // ----------------------------------------
  updateCartItem: async (productId, quantity) => {
    try {
      if (!productId) {
        console.error("❌ updateCartItem: productId is missing");
        return;
      }

      const response = await axiosInstance.put('/cart/update', {
        productId,
        quantity,
      });

      return response.data;

    } catch (error) {
      console.error('❌ Error updating cart:', error.response?.data || error);
      throw error;
    }
  },

  // ----------------------------------------
  // REMOVE ITEM FROM CART
  // ----------------------------------------
  removeFromCart: async (productId) => {
    try {
      if (!productId) {
        console.error("❌ removeFromCart: productId is missing");
        return;
      }

      const response = await axiosInstance.delete(`/cart/remove/${productId}`);
      return response.data;

    } catch (error) {
      console.error('❌ Error removing item:', error.response?.data || error);
      throw error;
    }
  },

  // ----------------------------------------
  // CLEAR CART
  // ----------------------------------------
  clearCart: async () => {
    try {
      const response = await axiosInstance.delete('/cart/clear');
      return response.data;
    } catch (error) {
      console.error('❌ Error clearing cart:', error);
      throw error;
    }
  },
};

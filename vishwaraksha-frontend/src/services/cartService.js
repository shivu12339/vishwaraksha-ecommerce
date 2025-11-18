import { cartApi } from '../api/cartApi';

export const cartService = {

  addItem: async (productId, quantity = 1) => {
    if (!productId) {
      console.error("❌ cartService.addItem: productId missing");
      return;
    }
    try {
      return await cartApi.addToCart(productId, quantity);
    } catch (error) {
      console.error('Cart service error:', error);
      throw error;
    }
  },

  updateItem: async (productId, quantity) => {
    try {
      return await cartApi.updateCartItem(productId, quantity);
    } catch (error) {
      console.error('Cart service error:', error);
      throw error;
    }
  },

  removeItem: async (productId) => {
    try {
      return await cartApi.removeFromCart(productId);
    } catch (error) {
      console.error('Cart service error:', error);
      throw error;
    }
  },

  calculateTotal: (cartItems) =>
    cartItems.reduce((t, i) => t + i.price * i.quantity, 0),

  calculateItemCount: (cartItems) =>
    cartItems.reduce((c, i) => c + i.quantity, 0),
};

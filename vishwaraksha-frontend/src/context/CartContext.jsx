// src/context/CartContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import { cartService } from '../services/cartService';
import { toast } from 'react-toastify';

// MUST export this (fix for: "CartContext not exported")
export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // ---------------------------------------
  // LOAD CART FROM LOCAL STORAGE
  // ---------------------------------------
  useEffect(() => {
    try {
      const saved = localStorage.getItem('cart');
      if (saved) setCart(JSON.parse(saved));
    } catch (err) {
      console.error("Failed to load cart", err);
    }
  }, []);

  // ---------------------------------------
  // SAVE CART TO LOCAL STORAGE
  // ---------------------------------------
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // ============================================================
  // ⭐ FIXED: ADD TO CART — Always stores clean data + image URL
  // ============================================================
  const addToCart = async (product, quantity = 1) => {
    try {
      setLoading(true);

      const pid = product.id;

      // ⭐ FIXED IMAGE URL ALWAYS CORRECT
      const imageUrl =
        product.images && product.images.length > 0
          ? product.images[0].startsWith("http")
            ? product.images[0]
            : `http://localhost:8082/${product.images[0]}`
          : `https://via.placeholder.com/200?text=${product.name}`;

      const cartItem = {
        productId: pid,
        name: product.name,
        image: imageUrl,
        price: product.price,
        weight: product.weight,
        quantity,
      };

      // Check if already exists
      const existing = cart.find((item) => item.productId === pid);

      if (existing) {
        // Increase Quantity
        setCart(
          cart.map((item) =>
            item.productId === pid
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        );
        toast.success("Cart updated");
      } else {
        // Add new item
        setCart([...cart, cartItem]);
        toast.success("Added to cart");
      }

      // Backend sync
      try {
        await cartService.addItem(pid, quantity);
      } catch (error) {
        console.log("Backend sync failed");
      }
    } catch (error) {
      toast.error("Failed to add to cart");
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // UPDATE QUANTITY
  // ============================================================
  const updateQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart(
      cart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );

    try {
      await cartService.updateItem(productId, quantity);
    } catch {
      console.log("Backend sync failed");
    }
  };

  // ============================================================
  // REMOVE ITEM
  // ============================================================
  const removeFromCart = async (productId) => {
    setCart(cart.filter((item) => item.productId !== productId));
    toast.success("Removed from cart");

    try {
      await cartService.removeItem(productId);
    } catch {
      console.log("Backend sync failed");
    }
  };

  // ============================================================
  // CLEAR CART
  // ============================================================
  const clearCart = () => {
    setCart([]);
    toast.success("Cart cleared");
  };

  // ============================================================
  // TOTALS
  // ============================================================
  const getCartTotal = () => cartService.calculateTotal(cart);
  const getCartItemCount = () => cartService.calculateItemCount(cart);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

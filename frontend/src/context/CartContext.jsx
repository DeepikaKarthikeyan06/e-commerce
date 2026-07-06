import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, API_BASE } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch cart
  const fetchCart = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/cart`);
      if (response.data.success) {
        setCart(response.data.cart);
      }
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError(err.response?.data?.message || 'Error loading cart');
    } finally {
      setLoading(false);
    }
  };

  // Sync cart when user logs in/out
  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart({ items: [] });
    }
  }, [user]);

  // Add to cart
  const addToCart = async (productId, quantity = 1) => {
    if (!user) return { success: false, message: 'Please log in to add items to cart' };
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/cart`, { productId, quantity });
      if (response.data.success) {
        setCart(response.data.cart);
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Error adding to cart';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Update item quantity
  const updateQuantity = async (productId, quantity) => {
    setLoading(true);
    try {
      const response = await axios.put(`${API_BASE}/cart/${productId}`, { quantity });
      if (response.data.success) {
        setCart(response.data.cart);
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Error updating quantity';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    setLoading(true);
    try {
      const response = await axios.delete(`${API_BASE}/cart/${productId}`);
      if (response.data.success) {
        setCart(response.data.cart);
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Error removing from cart';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Clear cart
  const clearCart = async () => {
    setLoading(true);
    try {
      const response = await axios.delete(`${API_BASE}/cart`);
      if (response.data.success) {
        setCart(response.data.cart);
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Error clearing cart';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Calculations
  const getSubtotal = () => {
    return cart.items.reduce((sum, item) => {
      const price = item.product?.price || 0;
      return sum + price * item.quantity;
    }, 0);
  };

  const subtotal = getSubtotal();
  const tax = Number((subtotal * 0.08).toFixed(2)); // 8% Tax
  // Free delivery for orders above $50, otherwise $5.00
  const deliveryCharge = subtotal > 50 || subtotal === 0 ? 0.00 : 5.00;
  const grandTotal = Number((subtotal + tax + deliveryCharge).toFixed(2));
  const cartItemsCount = cart.items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems: cart.items,
        loading,
        error,
        subtotal,
        tax,
        deliveryCharge,
        grandTotal,
        cartItemsCount,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

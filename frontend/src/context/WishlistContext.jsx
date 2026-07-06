import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user, API_BASE } = useAuth();
  const { addToCart } = useCart();
  const [wishlist, setWishlist] = useState({ products: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch wishlist
  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/wishlist`);
      if (response.data.success) {
        setWishlist(response.data.wishlist);
      }
    } catch (err) {
      console.error('Error fetching wishlist:', err);
      setError(err.response?.data?.message || 'Error loading wishlist');
    } finally {
      setLoading(false);
    }
  };

  // Sync wishlist when user logs in/out
  useEffect(() => {
    if (user) {
      fetchWishlist();
    } else {
      setWishlist({ products: [] });
    }
  }, [user]);

  // Check if item is in wishlist
  const isInWishlist = (productId) => {
    return wishlist.products.some((prod) => prod._id === productId || prod === productId);
  };

  // Add to wishlist
  const addToWishlist = async (productId) => {
    if (!user) return { success: false, message: 'Please log in to add items to wishlist' };
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/wishlist`, { productId });
      if (response.data.success) {
        setWishlist(response.data.wishlist);
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Error adding to wishlist';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Remove from wishlist
  const removeFromWishlist = async (productId) => {
    setLoading(true);
    try {
      const response = await axios.delete(`${API_BASE}/wishlist/${productId}`);
      if (response.data.success) {
        setWishlist(response.data.wishlist);
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Error removing from wishlist';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Toggle wishlist
  const toggleWishlist = async (productId) => {
    if (isInWishlist(productId)) {
      return await removeFromWishlist(productId);
    } else {
      return await addToWishlist(productId);
    }
  };

  // Move wishlist item to cart
  const moveToCart = async (productId) => {
    const addResult = await addToCart(productId, 1);
    if (addResult.success) {
      // Remove from wishlist
      await removeFromWishlist(productId);
      return { success: true };
    }
    return addResult;
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems: wishlist.products,
        loading,
        error,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        moveToCart,
        fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);

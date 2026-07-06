import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ShoppingBag, Heart, User, Menu, X, Sparkles, LogOut, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItemsCount } = useCart();
  const { wishlistItems } = useWishlist();
  const navigate = useNavigate();
  
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <nav className="glass-nav sticky top-0 z-50 border-b border-glow-rose/30 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Sparkles className="h-6 w-6 text-glow-gold" />
              <span className="font-serif text-2xl font-bold tracking-wide text-glow-charcoal">
                Glow<span className="text-glow-gold">Cart</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-glow-charcoal hover:text-glow-gold font-medium transition-colors">
              Home
            </Link>
            <Link to="/products" className="text-glow-charcoal hover:text-glow-gold font-medium transition-colors">
              Shop Skincare
            </Link>
          </div>

          {/* Icon Shortcuts */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Wishlist Link */}
            <Link to="/wishlist" className="relative p-2 text-glow-charcoal hover:text-glow-gold transition-colors">
              <Heart className="h-6 w-6" />
              {wishlistItems.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xxs font-bold leading-none text-white bg-glow-gold-dark rounded-full">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link to="/cart" className="relative p-2 text-glow-charcoal hover:text-glow-gold transition-colors">
              <ShoppingBag className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xxs font-bold leading-none text-white bg-glow-gold-dark rounded-full">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* Account / Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-1 p-2 text-glow-charcoal hover:text-glow-gold transition-colors focus:outline-none"
              >
                <User className="h-6 w-6" />
                {user && <span className="text-sm font-medium hidden lg:inline-block">Hi, {user.name.split(' ')[0]}</span>}
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-3 w-48 bg-white border border-glow-rose/20 rounded-md shadow-lg py-2 z-50 animate-fade-in">
                  {user ? (
                    <>
                      <Link
                        to="/profile"
                        onClick={() => setShowDropdown(false)}
                        className="block px-4 py-2 text-sm text-glow-charcoal hover:bg-glow-peach hover:text-glow-gold-dark"
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/myorders"
                        onClick={() => setShowDropdown(false)}
                        className="block px-4 py-2 text-sm text-glow-charcoal hover:bg-glow-peach hover:text-glow-gold-dark"
                      >
                        My Orders
                      </Link>
                      {user.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setShowDropdown(false)}
                          className="flex items-center px-4 py-2 text-sm text-glow-darkgreen font-semibold bg-glow-sage/35 hover:bg-glow-sage"
                        >
                          <Shield className="h-4 w-4 mr-1.5 text-glow-gold" />
                          Admin Panel
                        </Link>
                      )}
                      <hr className="border-glow-rose/10 my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4 mr-1.5" />
                        Log Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setShowDropdown(false)}
                        className="block px-4 py-2 text-sm text-glow-charcoal hover:bg-glow-peach hover:text-glow-gold-dark"
                      >
                        Log In
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setShowDropdown(false)}
                        className="block px-4 py-2 text-sm text-glow-charcoal hover:bg-glow-peach hover:text-glow-gold-dark"
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center space-x-4">
            {/* Wishlist Link Mobile */}
            <Link to="/wishlist" className="relative p-1.5 text-glow-charcoal hover:text-glow-gold">
              <Heart className="h-6 w-6" />
              {wishlistItems.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xxs font-bold leading-none text-white bg-glow-gold-dark rounded-full">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart Link Mobile */}
            <Link to="/cart" className="relative p-1.5 text-glow-charcoal hover:text-glow-gold">
              <ShoppingBag className="h-6 w-6" />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xxs font-bold leading-none text-white bg-glow-gold-dark rounded-full">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-glow-charcoal hover:text-glow-gold focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-glow-cream border-t border-glow-rose/20 px-2 pt-2 pb-4 space-y-1 shadow-inner animate-slide-up">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-glow-charcoal hover:bg-glow-peach hover:text-glow-gold-dark"
          >
            Home
          </Link>
          <Link
            to="/products"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-glow-charcoal hover:bg-glow-peach hover:text-glow-gold-dark"
          >
            Shop Skincare
          </Link>

          <hr className="border-glow-rose/10 my-2" />

          {user ? (
            <>
              <div className="px-3 py-2 text-xs font-semibold text-glow-gold-dark uppercase tracking-wider">
                Account Settings
              </div>
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-glow-charcoal hover:bg-glow-peach"
              >
                My Profile
              </Link>
              <Link
                to="/myorders"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-glow-charcoal hover:bg-glow-peach"
              >
                My Orders
              </Link>
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center px-3 py-2 rounded-md text-base font-semibold text-glow-darkgreen bg-glow-sage/35 hover:bg-glow-sage"
                >
                  <Shield className="h-5 w-5 mr-2 text-glow-gold" />
                  Admin Panel
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left flex items-center px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50 mt-2"
              >
                <LogOut className="h-5 w-5 mr-2" />
                Log Out
              </button>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-2 p-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center px-4 py-2 border border-glow-gold text-glow-gold hover:bg-glow-rose/25 rounded-md font-medium text-center"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center px-4 py-2 bg-glow-gold text-white hover:bg-glow-gold-dark rounded-md font-medium text-center"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react';
import Loader from '../components/Loader';

const Cart = () => {
  const {
    cartItems,
    loading,
    subtotal,
    tax,
    deliveryCharge,
    grandTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  const handleQtyChange = (productId, currentQty, amount, stockLimit) => {
    const newQty = currentQty + amount;
    if (newQty >= 1 && newQty <= stockLimit) {
      updateQuantity(productId, newQty);
    }
  };

  if (loading && cartItems.length === 0) {
    return (
      <div className="py-24">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in text-left">
      <div className="text-left space-y-2">
        <h1 className="font-serif text-3xl font-bold text-glow-charcoal">Your Shopping Cart</h1>
        <p className="text-glow-charcoal/70 text-sm">Review your selected organic beauty products.</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white rounded-xl border border-glow-rose/25 p-16 text-center space-y-6 max-w-2xl mx-auto">
          <div className="p-4 bg-glow-peach/40 rounded-full inline-block text-glow-gold-dark">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-bold text-glow-charcoal">Your cart is currently empty</h3>
            <p className="text-sm text-glow-charcoal/60">Explore our clean skincare catalog and find your routine.</p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-glow-gold hover:bg-glow-gold-dark text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart items list table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-glow-rose/25 overflow-hidden shadow-sm">
              <div className="hidden sm:grid grid-cols-6 gap-4 bg-glow-peach/40 px-6 py-3 border-b border-glow-rose/20 text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">
                <span className="col-span-3">Product</span>
                <span className="text-center">Quantity</span>
                <span className="text-right">Price</span>
                <span className="text-right">Total</span>
              </div>

              <div className="divide-y divide-glow-rose/10">
                {cartItems.map((item) => {
                  const product = item.product;
                  if (!product) return null;
                  return (
                    <div
                      key={item._id || product._id}
                      className="grid grid-cols-1 sm:grid-cols-6 gap-4 items-center px-6 py-6"
                    >
                      {/* Product Image & Details */}
                      <div className="col-span-3 flex space-x-4">
                        <Link
                          to={`/products/${product._id}`}
                          className="w-20 h-20 bg-glow-peach/40 rounded-lg overflow-hidden flex-shrink-0 border border-glow-rose/20"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="space-y-1">
                          <span className="text-xxs font-bold text-glow-gold-dark uppercase tracking-wider block">
                            {product.brand}
                          </span>
                          <Link
                            to={`/products/${product._id}`}
                            className="font-serif text-sm font-bold text-glow-charcoal hover:text-glow-gold transition-colors block line-clamp-1"
                          >
                            {product.name}
                          </Link>
                          <span className="text-xxs text-glow-charcoal/50 bg-glow-rose/30 px-2 py-0.5 rounded-full capitalize">
                            {product.skinType[0]} skin
                          </span>
                        </div>
                      </div>

                      {/* Quantity counter controls */}
                      <div className="flex sm:justify-center items-center">
                        <div className="flex items-center border border-glow-rose/30 rounded bg-white">
                          <button
                            onClick={() => handleQtyChange(product._id, item.quantity, -1, product.stock)}
                            disabled={item.quantity <= 1}
                            className="p-1 hover:bg-glow-peach/40 text-glow-charcoal/80 disabled:opacity-30 focus:outline-none"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-glow-charcoal">{item.quantity}</span>
                          <button
                            onClick={() => handleQtyChange(product._id, item.quantity, 1, product.stock)}
                            disabled={item.quantity >= product.stock}
                            className="p-1 hover:bg-glow-peach/40 text-glow-charcoal/80 disabled:opacity-30 focus:outline-none"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Price per unit */}
                      <div className="flex sm:justify-end items-center text-sm font-sans text-glow-charcoal/70">
                        <span className="sm:hidden font-bold mr-1.5">Price:</span>
                        <span>${product.price.toFixed(2)}</span>
                      </div>

                      {/* Line Item Total */}
                      <div className="flex sm:justify-end items-center text-sm font-serif font-bold text-glow-gold-dark justify-between sm:justify-end">
                        <span className="sm:hidden font-bold text-glow-charcoal text-xs">Total:</span>
                        <div className="flex items-center space-x-4">
                          <span>${(product.price * item.quantity).toFixed(2)}</span>
                          <button
                            onClick={() => removeFromCart(product._id)}
                            className="text-glow-charcoal/40 hover:text-red-600 transition-colors p-1.5 focus:outline-none"
                            title="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clear Cart Button */}
            <div className="flex justify-between items-center pt-2">
              <Link
                to="/products"
                className="text-glow-gold hover:text-glow-gold-dark text-sm font-bold flex items-center space-x-1.5 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Continue Shopping</span>
              </Link>
              <button
                onClick={clearCart}
                className="text-red-500 hover:text-red-700 text-sm font-semibold border border-red-200 hover:bg-red-50 px-4 py-2 rounded-lg transition-all focus:outline-none"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Pricing summary column */}
          <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-6 lg:sticky lg:top-24">
            <h3 className="font-serif text-lg font-bold text-glow-charcoal border-b border-glow-rose/15 pb-3">
              Order Summary
            </h3>

            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between text-glow-charcoal/80">
                <span>Subtotal</span>
                <span className="font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-glow-charcoal/80">
                <span>Estimated GST / Tax (8%)</span>
                <span className="font-bold">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-glow-charcoal/80">
                <span>Delivery Charge</span>
                {deliveryCharge === 0 ? (
                  <span className="text-glow-darkgreen font-semibold uppercase text-xs">Free Delivery</span>
                ) : (
                  <span className="font-bold">${deliveryCharge.toFixed(2)}</span>
                )}
              </div>
              {deliveryCharge > 0 && (
                <p className="text-xxs text-glow-gold-dark italic leading-tight">
                  💡 Tip: Add ${(50.00 - subtotal).toFixed(2)} more to qualify for Free Delivery!
                </p>
              )}
              <hr className="border-glow-rose/15" />
              <div className="flex justify-between text-base font-serif font-bold text-glow-charcoal">
                <span>Grand Total</span>
                <span className="text-glow-gold-dark text-lg">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-glow-gold hover:bg-glow-gold-dark text-white py-3 rounded-lg font-bold shadow-md transition-colors duration-300 flex items-center justify-center space-x-2 focus:outline-none"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

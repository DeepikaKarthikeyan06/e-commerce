import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { MapPin, Phone, CreditCard, ChevronRight, AlertCircle } from 'lucide-react';
import Loader from '../components/Loader';

const Checkout = () => {
  const { user, API_BASE } = useAuth();
  const { cartItems, subtotal, tax, deliveryCharge, grandTotal, clearCart, fetchCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery'); // Default COD
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Prefill details if user has profile data
  useEffect(() => {
    // If cart is empty and not loading, go to cart page
    if (cartItems.length === 0 && !loading) {
      navigate('/cart');
      return;
    }

    const fetchUserProfile = async () => {
      try {
        const response = await axios.get(`${API_BASE}/auth/profile`);
        if (response.data.success) {
          const profile = response.data.user;
          if (profile.shippingAddress) {
            setAddress(profile.shippingAddress.address || '');
            setCity(profile.shippingAddress.city || '');
            setState(profile.shippingAddress.state || '');
            setZipCode(profile.shippingAddress.zipCode || '');
            setCountry(profile.shippingAddress.country || '');
          }
          if (profile.contactDetails) {
            setPhone(profile.contactDetails.phone || '');
          }
        }
      } catch (err) {
        console.error('Error fetching user profile for prefill:', err);
      }
    };

    if (user) {
      fetchUserProfile();
    }
  }, [user, cartItems, navigate, API_BASE]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!address || !city || !state || !zipCode || !country || !phone) {
      setErrorMsg('Please fill in all shipping details and phone number.');
      return;
    }

    setLoading(true);

    const orderItems = cartItems.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      quantity: item.quantity,
      price: item.product.price,
      image: item.product.images[0],
    }));

    const shippingAddress = { address, city, state, zipCode, country };
    const contactDetails = { phone };

    try {
      const response = await axios.post(`${API_BASE}/orders`, {
        orderItems,
        shippingAddress,
        contactDetails,
        paymentMethod,
        itemsPrice: subtotal,
        taxPrice: tax,
        shippingPrice: deliveryCharge,
        totalPrice: grandTotal,
      });

      if (response.data.success) {
        const orderId = response.data.order._id;
        // Optionally update user's profile with address if they didn't have one
        if (user && (!user.shippingAddress?.address || !user.contactDetails?.phone)) {
          await axios.put(`${API_BASE}/auth/profile`, {
            shippingAddress,
            contactDetails,
          });
        }
        
        // Force refresh cart context
        await fetchCart();
        setLoading(false);
        navigate(`/order-success/${orderId}`);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error creating order');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24">
        <Loader size="large" />
        <p className="text-center font-serif italic text-glow-gold-dark text-sm mt-3 animate-pulse">
          Placing your clean skincare order...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in text-left">
      <div className="text-left space-y-2">
        <h1 className="font-serif text-3xl font-bold text-glow-charcoal">Secure Checkout</h1>
        <p className="text-glow-charcoal/70 text-sm">Enter your shipping details and choose payment.</p>
      </div>

      {errorMsg && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl text-xs font-semibold border border-red-200 flex items-start space-x-2">
          <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Shipping & Contact Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address Container */}
          <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-glow-charcoal flex items-center space-x-2 border-b border-glow-rose/15 pb-3">
              <MapPin className="h-5 w-5 text-glow-gold" />
              <span>Shipping Address</span>
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Street Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, suite, unit, building, street address"
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New York"
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">State / Region</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="NY"
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Postal / Zip Code</label>
                  <input
                    type="text"
                    required
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="10001"
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Country</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="United States"
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details Container */}
          <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-glow-charcoal flex items-center space-x-2 border-b border-glow-rose/15 pb-3">
              <Phone className="h-5 w-5 text-glow-gold" />
              <span>Contact Details</span>
            </h3>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Phone Number</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 019-2834"
                className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold"
              />
            </div>
          </div>

          {/* Payment Method Container */}
          <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-glow-charcoal flex items-center space-x-2 border-b border-glow-rose/15 pb-3">
              <CreditCard className="h-5 w-5 text-glow-gold" />
              <span>Payment Method</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className={`flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                paymentMethod === 'Cash on Delivery'
                  ? 'border-glow-gold bg-glow-peach/25 shadow-sm font-bold'
                  : 'border-glow-rose/20 bg-white hover:bg-glow-cream/50'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={paymentMethod === 'Cash on Delivery'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-4 w-4 text-glow-gold focus:ring-glow-gold border-glow-rose/30"
                />
                <div className="text-left">
                  <p className="text-sm text-glow-charcoal">Cash on Delivery</p>
                  <p className="text-xxs text-glow-charcoal/50">Pay at your doorstep</p>
                </div>
              </label>

              <label className={`flex items-center space-x-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                paymentMethod === 'Demo Online Payment'
                  ? 'border-glow-gold bg-glow-peach/25 shadow-sm font-bold'
                  : 'border-glow-rose/20 bg-white hover:bg-glow-cream/50'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="Demo Online Payment"
                  checked={paymentMethod === 'Demo Online Payment'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-4 w-4 text-glow-gold focus:ring-glow-gold border-glow-rose/30"
                />
                <div className="text-left">
                  <p className="text-sm text-glow-charcoal">Demo Online Payment</p>
                  <p className="text-xxs text-glow-charcoal/50">Simulate card payment instantly</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Side: Order Review Summary */}
        <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-6 lg:sticky lg:top-24">
          <h3 className="font-serif text-lg font-bold text-glow-charcoal border-b border-glow-rose/15 pb-3">
            Review Your Order
          </h3>

          {/* Line items mini table */}
          <div className="divide-y divide-glow-rose/10 max-h-60 overflow-y-auto pr-1">
            {cartItems.map((item) => {
              if (!item.product) return null;
              return (
                <div key={item._id} className="flex py-3 justify-between text-sm">
                  <div className="flex space-x-2 text-left">
                    <span className="font-bold text-glow-gold-dark text-xs">{item.quantity}×</span>
                    <div>
                      <p className="font-medium text-glow-charcoal line-clamp-1">{item.product.name}</p>
                      <p className="text-xxs text-glow-charcoal/40 font-sans">{item.product.brand}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-glow-charcoal/80">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              );
            })}
          </div>

          <hr className="border-glow-rose/15" />

          {/* Pricing detail list */}
          <div className="space-y-3.5 text-sm">
            <div className="flex justify-between text-glow-charcoal/70">
              <span>Items Total</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-glow-charcoal/70">
              <span>GST / Tax (8%)</span>
              <span className="font-semibold">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-glow-charcoal/70">
              <span>Delivery Fee</span>
              {deliveryCharge === 0 ? (
                <span className="text-glow-darkgreen font-semibold text-xs uppercase">Free</span>
              ) : (
                <span className="font-semibold">${deliveryCharge.toFixed(2)}</span>
              )}
            </div>
            <hr className="border-glow-rose/15" />
            <div className="flex justify-between text-base font-serif font-bold text-glow-charcoal">
              <span>Grand Total</span>
              <span className="text-glow-gold-dark text-lg">${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-glow-gold hover:bg-glow-gold-dark text-white py-3.5 rounded-lg font-bold shadow-md transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none"
          >
            <span>Place Order - ${grandTotal.toFixed(2)}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;

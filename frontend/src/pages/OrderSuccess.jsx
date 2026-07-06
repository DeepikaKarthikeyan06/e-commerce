import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Calendar, MapPin, Phone, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';
import Loader from '../components/Loader';

const OrderSuccess = () => {
  const { id } = useParams();
  const { API_BASE } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const response = await axios.get(`${API_BASE}/orders/${id}`);
        if (response.data.success) {
          setOrder(response.data.order);
        }
      } catch (error) {
        console.error('Error fetching success order details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrderDetails();
  }, [id, API_BASE]);

  if (loading) {
    return (
      <div className="py-24">
        <Loader size="large" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h2 className="font-serif text-2xl font-bold text-glow-charcoal">Order Confirmation Not Found</h2>
        <p className="text-glow-charcoal/60 text-sm">We couldn't retrieve the details for Order ID: {id}</p>
        <Link to="/products" className="bg-glow-gold text-white px-6 py-2 rounded-md font-semibold text-sm">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-fade-in text-left space-y-8">
      {/* Thank you Banner */}
      <div className="bg-white p-8 rounded-2xl border border-glow-rose/25 shadow-sm text-center space-y-4">
        <div className="inline-flex p-4 bg-glow-sage rounded-full text-glow-darkgreen animate-bounce">
          <Sparkles className="h-8 w-8 text-glow-gold" />
        </div>
        <div className="space-y-1">
          <h1 className="font-serif text-3xl font-bold text-glow-charcoal">Thank You For Your Order!</h1>
          <p className="text-sm text-glow-darkgreen font-semibold">Your skin is going to thank you.</p>
        </div>
        <div className="bg-glow-peach/40 border border-glow-rose/20 rounded-lg p-3 inline-block">
          <p className="text-xs text-glow-charcoal/80">
            Order Reference ID: <span className="font-bold text-glow-charcoal select-all">{order._id}</span>
          </p>
        </div>
      </div>

      {/* Grid of Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shipping address & Contact */}
        <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-glow-charcoal border-b border-glow-rose/15 pb-2">
            Delivery Details
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-2">
              <MapPin className="h-4.5 w-4.5 text-glow-gold flex-shrink-0 mt-0.5" />
              <div className="text-glow-charcoal/80">
                <p className="font-medium text-glow-charcoal">{order.user.name}</p>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}</p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4.5 w-4.5 text-glow-gold flex-shrink-0" />
              <span className="text-glow-charcoal/80">{order.contactDetails.phone}</span>
            </div>
          </div>
        </div>

        {/* Estimated Date & Payment */}
        <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-4">
          <h3 className="font-serif text-base font-bold text-glow-charcoal border-b border-glow-rose/15 pb-2">
            Delivery Status
          </h3>
          <div className="space-y-3.5 text-sm">
            <div className="flex items-start space-x-2">
              <Calendar className="h-4.5 w-4.5 text-glow-gold flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-glow-charcoal">Estimated Arrival Date</p>
                <p className="text-glow-gold-dark font-bold text-base">
                  {new Date(order.estimatedDeliveryDate).toLocaleDateString(undefined, {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <CreditCard className="h-4.5 w-4.5 text-glow-gold flex-shrink-0" />
              <div className="text-glow-charcoal/80 flex items-center space-x-1.5">
                <span>{order.paymentMethod}</span>
                <span className={`text-xxs px-2 py-0.5 rounded font-bold uppercase ${
                  order.isPaid ? 'bg-glow-sage text-glow-darkgreen' : 'bg-amber-100 text-amber-700'
                }`}>
                  {order.isPaid ? 'Paid' : 'Unpaid'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ordered Products summary */}
      <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-4">
        <h3 className="font-serif text-base font-bold text-glow-charcoal border-b border-glow-rose/15 pb-2">
          Ordered Products
        </h3>
        <div className="divide-y divide-glow-rose/10">
          {order.orderItems.map((item) => (
            <div key={item._id} className="flex items-center py-4 justify-between">
              <div className="flex space-x-4">
                <div className="w-14 h-14 rounded-md overflow-hidden bg-glow-peach/40 border border-glow-rose/20 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-left space-y-0.5">
                  <p className="font-serif text-sm font-bold text-glow-charcoal line-clamp-1">{item.name}</p>
                  <p className="text-xs text-glow-charcoal/50">
                    Quantity: <span className="font-bold">{item.quantity}</span> × ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
              <span className="font-serif font-bold text-glow-gold-dark text-sm">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Pricing totals */}
        <div className="border-t border-glow-rose/15 pt-4 text-sm space-y-2 text-right max-w-xs ml-auto">
          <div className="flex justify-between text-glow-charcoal/70">
            <span>Items Subtotal</span>
            <span className="font-semibold">${order.itemsPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-glow-charcoal/70">
            <span>Tax (8%)</span>
            <span className="font-semibold">${order.taxPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-glow-charcoal/70">
            <span>Delivery Fee</span>
            <span>${order.shippingPrice.toFixed(2)}</span>
          </div>
          <hr className="border-glow-rose/15" />
          <div className="flex justify-between text-base font-serif font-bold text-glow-charcoal">
            <span>Grand Total Paid</span>
            <span className="text-glow-gold-dark text-lg">${order.totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Back button */}
      <div className="flex justify-center pt-4">
        <Link
          to="/products"
          className="bg-glow-gold hover:bg-glow-gold-dark text-white px-8 py-3 rounded-lg font-bold shadow-md transition-colors duration-300 flex items-center space-x-2 focus:outline-none"
        >
          <ShoppingBag className="h-5 w-5 text-white" />
          <span>Continue Shopping</span>
          <ArrowRight className="h-5 w-5 text-white" />
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;

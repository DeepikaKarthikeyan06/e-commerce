import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, ChevronDown, ChevronUp, Calendar, MapPin, Truck } from 'lucide-react';
import Loader from '../components/Loader';

const MyOrders = () => {
  const { API_BASE } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const response = await axios.get(`${API_BASE}/orders/myorders`);
        if (response.data.success) {
          setOrders(response.data.orders);
        }
      } catch (error) {
        console.error('Error fetching my orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, [API_BASE]);

  const toggleExpandOrder = (orderId) => {
    if (expandedOrderId === orderId) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(orderId);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Pending: 'bg-yellow-50 text-yellow-700 border-yellow-250',
      Processing: 'bg-blue-50 text-blue-700 border-blue-250',
      Shipped: 'bg-purple-50 text-purple-700 border-purple-250',
      Delivered: 'bg-glow-sage text-glow-darkgreen border-glow-rose/25',
      Cancelled: 'bg-red-50 text-red-700 border-red-250',
    };
    return colors[status] || 'bg-glow-cream text-glow-charcoal';
  };

  if (loading) {
    return (
      <div className="py-24">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in text-left">
      <div className="text-left space-y-2">
        <h1 className="font-serif text-3xl font-bold text-glow-charcoal">Your Purchase History</h1>
        <p className="text-glow-charcoal/70 text-sm">Track your shipments and view past invoices.</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-xl border border-glow-rose/25 p-16 text-center space-y-6 max-w-2xl mx-auto">
          <div className="p-4 bg-glow-peach/40 rounded-full inline-block text-glow-gold-dark">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-bold text-glow-charcoal">No orders found</h3>
            <p className="text-sm text-glow-charcoal/60">You haven't placed any orders yet.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const isExpanded = expandedOrderId === order._id;
            return (
              <div
                key={order._id}
                className="bg-white rounded-xl border border-glow-rose/25 overflow-hidden shadow-sm transition-all duration-300"
              >
                {/* Accordion Header */}
                <div
                  onClick={() => toggleExpandOrder(order._id)}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 cursor-pointer hover:bg-glow-peach/10 transition-colors gap-4"
                >
                  <div className="grid grid-cols-2 sm:flex sm:space-x-8 gap-2 w-full sm:w-auto">
                    <div>
                      <p className="text-xxs font-bold text-glow-charcoal/50 uppercase tracking-wider">Date Placed</p>
                      <p className="text-sm font-semibold text-glow-charcoal">
                        {new Date(order.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xxs font-bold text-glow-charcoal/50 uppercase tracking-wider">Order Total</p>
                      <p className="text-sm font-bold text-glow-gold-dark">${order.totalPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xxs font-bold text-glow-charcoal/50 uppercase tracking-wider">Reference ID</p>
                      <p className="text-xs text-glow-charcoal/80 font-mono select-all truncate max-w-[120px]">{order._id}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 self-end sm:self-auto">
                    <span className={`px-2.5 py-1 text-xs font-bold uppercase rounded border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                    {isExpanded ? <ChevronUp className="h-5 w-5 text-glow-charcoal/55" /> : <ChevronDown className="h-5 w-5 text-glow-charcoal/55" />}
                  </div>
                </div>

                {/* Expanded Details body */}
                {isExpanded && (
                  <div className="border-t border-glow-rose/15 bg-glow-peach/5 p-6 space-y-6 animate-slide-up">
                    {/* Products details */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-glow-charcoal/70 uppercase tracking-wider">Items in Order</p>
                      <div className="divide-y divide-glow-rose/10 bg-white border border-glow-rose/25 rounded-lg overflow-hidden">
                        {order.orderItems.map((item) => (
                          <div key={item._id} className="flex items-center justify-between p-4 text-sm">
                            <div className="flex space-x-3">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-10 h-10 rounded object-cover bg-glow-peach/40 border border-glow-rose/20"
                              />
                              <div className="text-left">
                                <p className="font-medium text-glow-charcoal">{item.name}</p>
                                <p className="text-xxs text-glow-charcoal/40 font-sans">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                              </div>
                            </div>
                            <span className="font-semibold text-glow-gold-dark">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Shipping particulars */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                      {/* Shipping info */}
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-glow-charcoal/70 uppercase tracking-wider flex items-center">
                          <MapPin className="h-4 w-4 mr-1 text-glow-gold" />
                          <span>Shipping Address</span>
                        </p>
                        <div className="text-glow-charcoal/80 pl-5">
                          <p>{order.shippingAddress.address}</p>
                          <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}</p>
                          <p>{order.shippingAddress.country}</p>
                          <p className="text-xs text-glow-charcoal/60 mt-1">📞 Contact: {order.contactDetails.phone}</p>
                        </div>
                      </div>

                      {/* Timeline info */}
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-glow-charcoal/70 uppercase tracking-wider flex items-center">
                          <Truck className="h-4 w-4 mr-1 text-glow-gold" />
                          <span>Delivery Status</span>
                        </p>
                        <div className="pl-5 space-y-1">
                          <p className="text-glow-charcoal/80">
                            Estimated Delivery:{' '}
                            <span className="font-bold text-glow-charcoal">
                              {new Date(order.estimatedDeliveryDate).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </p>
                          <p className="text-xs text-glow-charcoal/60">
                            Payment Method: {order.paymentMethod} ({order.isPaid ? 'Paid' : 'Unpaid'})
                          </p>
                          {order.isDelivered && (
                            <p className="text-xs text-glow-darkgreen font-semibold">
                              ✓ Delivered on: {new Date(order.deliveredAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;

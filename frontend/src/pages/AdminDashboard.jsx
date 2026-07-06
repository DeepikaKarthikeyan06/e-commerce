import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Shield, Sparkles, DollarSign, Package, ShoppingCart, Users, Plus, Edit, Trash2, CheckCircle, AlertCircle, Eye, EyeOff, Save, X } from 'lucide-react';
import Loader from '../components/Loader';

const AdminDashboard = () => {
  const { API_BASE } = useAuth();
  
  // Dashboard stats
  const [stats, setStats] = useState({ totalRevenue: 0, totalOrders: 0, totalProducts: 0, totalUsers: 0 });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Messages
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Modals state
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null if adding new product

  // Form fields for Product
  const [prodName, setProdName] = useState('');
  const [prodBrand, setProdBrand] = useState('');
  const [prodCategory, setProdCategory] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodIngredients, setProdIngredients] = useState('');
  const [prodSkinType, setProdSkinType] = useState('All');
  const [prodPrice, setProdPrice] = useState(0);
  const [prodStock, setProdStock] = useState(0);
  const [prodImage, setProdImage] = useState('');
  const [prodUsage, setProdUsage] = useState('');

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // Fetch stats
      const statsRes = await axios.get(`${API_BASE}/admin/stats`);
      if (statsRes.data.success) {
        setStats(statsRes.data.stats);
      }

      // Fetch products
      const prodRes = await axios.get(`${API_BASE}/products`);
      if (prodRes.data.success) {
        setProducts(prodRes.data.products);
      }

      // Fetch orders
      const orderRes = await axios.get(`${API_BASE}/admin/orders`);
      if (orderRes.data.success) {
        setOrders(orderRes.data.orders);
      }

      // Fetch users
      const userRes = await axios.get(`${API_BASE}/admin/users`);
      if (userRes.data.success) {
        setUsers(userRes.data.users);
      }
    } catch (error) {
      console.error('Error loading admin details:', error);
      setErrorMsg('Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [API_BASE]);

  // Handle open Product modal
  const openAddProductModal = () => {
    setEditingProduct(null);
    setProdName('');
    setProdBrand('');
    setProdCategory('Cleanser');
    setProdDesc('');
    setProdIngredients('');
    setProdSkinType('All');
    setProdPrice('');
    setProdStock('');
    setProdImage('https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80');
    setProdUsage('');
    setShowProductModal(true);
  };

  const openEditProductModal = (product) => {
    setEditingProduct(product);
    setProdName(product.name);
    setProdBrand(product.brand);
    setProdCategory(product.category);
    setProdDesc(product.description);
    setProdIngredients(product.ingredients.join(', '));
    setProdSkinType(product.skinType.join(', '));
    setProdPrice(product.price);
    setProdStock(product.stock);
    setProdImage(product.images[0]);
    setProdUsage(product.usage);
    setShowProductModal(true);
  };

  // Submit Product Form (Create / Edit)
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Prepare ingredients & skin concern arrays
    const ingredientsArr = prodIngredients.split(',').map((i) => i.trim()).filter((i) => i);
    const skinConcernArr = prodSkinType.split(',').map((s) => s.trim()).filter((s) => s);

    const payload = {
      name: prodName,
      brand: prodBrand,
      category: prodCategory,
      description: prodDesc,
      ingredients: ingredientsArr,
      skinType: skinConcernArr,
      price: Number(prodPrice),
      stock: Number(prodStock),
      images: [prodImage],
      usage: prodUsage,
    };

    try {
      let response;
      if (editingProduct) {
        // Edit product
        response = await axios.put(`${API_BASE}/admin/products/${editingProduct._id}`, payload);
      } else {
        // Add new product
        response = await axios.post(`${API_BASE}/admin/products`, payload);
      }

      if (response.data.success) {
        setSuccessMsg(editingProduct ? 'Product updated successfully!' : 'Product added successfully!');
        setShowProductModal(false);
        fetchAdminData();
        setTimeout(() => setSuccessMsg(''), 5000);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error saving product');
    }
  };

  // Delete product
  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this skincare product?')) return;
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const response = await axios.delete(`${API_BASE}/admin/products/${productId}`);
      if (response.data.success) {
        setSuccessMsg('Product deleted successfully');
        fetchAdminData();
        setTimeout(() => setSuccessMsg(''), 5000);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error deleting product');
    }
  };

  // Update order status
  const handleOrderStatusUpdate = async (orderId, newStatus) => {
    setErrorMsg('');
    setSuccessMsg('');
    try {
      const response = await axios.put(`${API_BASE}/admin/orders/${orderId}/status`, { status: newStatus });
      if (response.data.success) {
        setSuccessMsg(`Order status updated to "${newStatus}"`);
        fetchAdminData();
        setTimeout(() => setSuccessMsg(''), 5000);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error updating order status');
    }
  };

  if (loading && stats.totalProducts === 0) {
    return (
      <div className="py-24">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in text-left">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-left space-y-2 sm:space-y-0">
        <div className="space-y-1">
          <h1 className="font-serif text-3xl font-bold text-glow-charcoal flex items-center space-x-2">
            <Shield className="h-7 w-7 text-glow-gold" />
            <span>GlowCart Admin Dashboard</span>
          </h1>
          <p className="text-glow-charcoal/70 text-sm">Store sales, orders management, and product database control.</p>
        </div>
      </div>

      {successMsg && (
        <div className="bg-glow-sage text-glow-darkgreen p-4 rounded-xl text-xs font-semibold border border-glow-rose/25 flex items-center space-x-2">
          <CheckCircle className="h-4.5 w-4.5 text-glow-gold-dark flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl text-xs font-semibold border border-red-200 flex items-start space-x-2">
          <AlertCircle className="h-4.5 w-4.5 text-red-600 flex-shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Stats Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl border border-glow-rose/20 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-glow-peach rounded-full text-glow-gold-dark">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xxs font-bold text-glow-charcoal/50 uppercase tracking-wider">Total Revenue</p>
            <p className="text-xl font-bold text-glow-charcoal">${stats.totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-glow-rose/20 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-glow-rose rounded-full text-glow-gold-dark">
            <ShoppingCart className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xxs font-bold text-glow-charcoal/50 uppercase tracking-wider">Total Orders</p>
            <p className="text-xl font-bold text-glow-charcoal">{stats.totalOrders}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-glow-rose/20 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-glow-sage rounded-full text-glow-darkgreen">
            <Package className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xxs font-bold text-glow-charcoal/50 uppercase tracking-wider">Total Products</p>
            <p className="text-xl font-bold text-glow-charcoal">{stats.totalProducts}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-glow-rose/20 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-glow-cream rounded-full text-glow-gold-dark border border-glow-rose/25">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xxs font-bold text-glow-charcoal/50 uppercase tracking-wider">Registered Users</p>
            <p className="text-xl font-bold text-glow-charcoal">{stats.totalUsers}</p>
          </div>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-glow-rose/25 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 pr-6 focus:outline-none border-b-2 transition-colors ${
            activeTab === 'overview'
              ? 'border-glow-gold text-glow-gold-dark'
              : 'border-transparent text-glow-charcoal/60 hover:text-glow-charcoal'
          }`}
        >
          Product Catalog
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-6 focus:outline-none border-b-2 transition-colors ${
            activeTab === 'orders'
              ? 'border-glow-gold text-glow-gold-dark'
              : 'border-transparent text-glow-charcoal/60 hover:text-glow-charcoal'
          }`}
        >
          Manage Orders
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`pb-3 px-6 focus:outline-none border-b-2 transition-colors ${
            activeTab === 'users'
              ? 'border-glow-gold text-glow-gold-dark'
              : 'border-transparent text-glow-charcoal/60 hover:text-glow-charcoal'
          }`}
        >
          Registered Users
        </button>
      </div>

      {/* Tab Panels */}
      <div className="min-h-[400px]">
        {/* Products catalog list view */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white px-5 py-4 rounded-xl border border-glow-rose/25 shadow-sm">
              <span className="text-sm font-bold text-glow-charcoal/80">Inventory Database ({products.length} Items)</span>
              <button
                onClick={openAddProductModal}
                className="bg-glow-gold hover:bg-glow-gold-dark text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center space-x-1.5 focus:outline-none"
              >
                <Plus className="h-4 w-4 text-white" />
                <span>Add Skincare Product</span>
              </button>
            </div>

            <div className="bg-white rounded-xl border border-glow-rose/25 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-glow-peach/40 border-b border-glow-rose/20 text-xxs font-bold uppercase tracking-wider text-glow-charcoal/70">
                    <tr>
                      <th className="px-6 py-4">Image</th>
                      <th className="px-6 py-4">Product Name</th>
                      <th className="px-6 py-4">Brand</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4 text-right">Price</th>
                      <th className="px-6 py-4 text-right">Stock</th>
                      <th className="px-6 py-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-glow-rose/10">
                    {products.map((prod) => (
                      <tr key={prod._id} className="hover:bg-glow-cream/35">
                        <td className="px-6 py-4">
                          <img
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-10 h-10 object-cover rounded bg-glow-peach/40 border border-glow-rose/20"
                          />
                        </td>
                        <td className="px-6 py-4 font-serif font-bold text-glow-charcoal leading-tight max-w-[240px]">
                          {prod.name}
                        </td>
                        <td className="px-6 py-4 text-glow-charcoal/70">{prod.brand}</td>
                        <td className="px-6 py-4 text-glow-charcoal/70">{prod.category}</td>
                        <td className="px-6 py-4 text-right font-semibold text-glow-gold-dark">
                          ${prod.price.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 text-right font-medium">
                          {prod.stock === 0 ? (
                            <span className="text-red-600 font-bold">Out</span>
                          ) : prod.stock <= 5 ? (
                            <span className="text-amber-500 font-bold">{prod.stock} (Low)</span>
                          ) : (
                            <span className="text-glow-darkgreen">{prod.stock}</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center space-x-2">
                            <button
                              onClick={() => openEditProductModal(prod)}
                              className="p-1.5 border border-glow-rose/20 text-glow-charcoal/70 hover:text-glow-gold hover:bg-glow-rose/10 rounded"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(prod._id)}
                              className="p-1.5 border border-glow-rose/20 text-glow-charcoal/70 hover:text-red-600 hover:bg-red-50 rounded"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders list view */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="bg-white px-5 py-4 rounded-xl border border-glow-rose/25 shadow-sm text-sm font-bold text-glow-charcoal/80">
              Customer Purchases ({orders.length} Placed)
            </div>

            <div className="bg-white rounded-xl border border-glow-rose/25 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-glow-peach/40 border-b border-glow-rose/20 text-xxs font-bold uppercase tracking-wider text-glow-charcoal/70">
                    <tr>
                      <th className="px-6 py-4">Reference ID</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Date Placed</th>
                      <th className="px-6 py-4 text-right">Total Price</th>
                      <th className="px-6 py-4">Payment</th>
                      <th className="px-6 py-4">Order Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-glow-rose/10">
                    {orders.map((order) => (
                      <tr key={order._id} className="hover:bg-glow-cream/35">
                        <td className="px-6 py-4 font-mono text-xs select-all truncate max-w-[120px]" title={order._id}>
                          {order._id}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-glow-charcoal leading-tight">{order.user?.name || 'Guest'}</p>
                          <p className="text-xxs text-glow-charcoal/50">{order.user?.email || 'N/A'}</p>
                        </td>
                        <td className="px-6 py-4 text-glow-charcoal/70">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-glow-gold-dark">
                          ${order.totalPrice.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-xxs px-2 py-0.5 rounded font-bold uppercase ${
                            order.isPaid ? 'bg-glow-sage text-glow-darkgreen' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {order.paymentMethod === 'Cash on Delivery' ? 'COD' : 'Paid'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={order.status}
                            onChange={(e) => handleOrderStatusUpdate(order._id, e.target.value)}
                            className="bg-glow-cream/35 border border-glow-rose/25 rounded px-2.5 py-1 text-xs text-glow-charcoal focus:outline-none focus:border-glow-gold cursor-pointer"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Users list view */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <div className="bg-white px-5 py-4 rounded-xl border border-glow-rose/25 shadow-sm text-sm font-bold text-glow-charcoal/80">
              Registered Accounts ({users.length} Users)
            </div>

            <div className="bg-white rounded-xl border border-glow-rose/25 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-glow-peach/40 border-b border-glow-rose/20 text-xxs font-bold uppercase tracking-wider text-glow-charcoal/70">
                    <tr>
                      <th className="px-6 py-4">User ID</th>
                      <th className="px-6 py-4">Account Name</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4">Joined Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-glow-rose/10">
                    {users.map((u) => (
                      <tr key={u._id} className="hover:bg-glow-cream/35">
                        <td className="px-6 py-4 font-mono text-xs select-all truncate max-w-[120px]">{u._id}</td>
                        <td className="px-6 py-4 font-semibold text-glow-charcoal">{u.name}</td>
                        <td className="px-6 py-4 text-glow-charcoal/80">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xxs px-2.5 py-0.5 rounded font-bold uppercase ${
                            u.role === 'admin' ? 'bg-glow-sage text-glow-darkgreen border border-glow-rose/25' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-glow-charcoal/50">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal Overlay */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-glow-rose/25 shadow-2xl w-full max-w-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 bg-glow-peach/40 border-b border-glow-rose/20">
              <h3 className="font-serif text-lg font-bold text-glow-charcoal flex items-center space-x-1.5">
                <Sparkles className="h-5 w-5 text-glow-gold" />
                <span>{editingProduct ? 'Edit Skincare Product' : 'Add New Skincare Product'}</span>
              </h3>
              <button
                onClick={() => setShowProductModal(false)}
                className="p-1 text-glow-charcoal/55 hover:text-red-500 rounded focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form Scrollable Body */}
            <form onSubmit={handleProductSubmit} className="p-6 space-y-4 overflow-y-auto flex-grow text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Product Name</label>
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="Hydrating Gentle Cleanser"
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Brand</label>
                  <input
                    type="text"
                    required
                    value={prodBrand}
                    onChange={(e) => setProdBrand(e.target.value)}
                    placeholder="AuraGlow"
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Category</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none"
                  >
                    <option value="Cleanser">Cleanser</option>
                    <option value="Moisturizer">Moisturizer</option>
                    <option value="Sunscreen">Sunscreen</option>
                    <option value="Serum">Serum</option>
                    <option value="Toner">Toner</option>
                    <option value="Face Mask">Face Mask</option>
                    <option value="Eye Cream">Eye Cream</option>
                    <option value="Body Lotion">Body Lotion</option>
                    <option value="Lip Balm">Lip Balm</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    placeholder="19.99"
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Stock Quantity</label>
                  <input
                    type="number"
                    required
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    placeholder="50"
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Target Skin Types (Comma separated)</label>
                <input
                  type="text"
                  required
                  value={prodSkinType}
                  onChange={(e) => setProdSkinType(e.target.value)}
                  placeholder="Dry, Oily, Sensitive, Combination, Normal"
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Description</label>
                <textarea
                  rows="3"
                  required
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  placeholder="Summarize product properties and hydration benefits..."
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none"
                ></textarea>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Ingredients (Comma separated)</label>
                <input
                  type="text"
                  required
                  value={prodIngredients}
                  onChange={(e) => setProdIngredients(e.target.value)}
                  placeholder="Water, Glycerin, Niacinamide, Hyaluronic Acid"
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Product Image URL</label>
                <input
                  type="url"
                  required
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Usage Instructions</label>
                <textarea
                  rows="2"
                  required
                  value={prodUsage}
                  onChange={(e) => setProdUsage(e.target.value)}
                  placeholder="Massage onto wet skin morning and night..."
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none"
                ></textarea>
              </div>

              {/* Modal Footer Controls */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-glow-rose/15 mt-4">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-4 py-2 border border-glow-rose/30 rounded-lg text-sm text-glow-charcoal hover:bg-glow-rose/10 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-glow-gold hover:bg-glow-gold-dark text-white rounded-lg text-sm font-bold shadow-md flex items-center space-x-1.5"
                >
                  <Save className="h-4 w-4" />
                  <span>{editingProduct ? 'Save Product' : 'Add Product'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

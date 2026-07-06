import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { Filter, Search, RotateCcw, ChevronDown } from 'lucide-react';

const Products = () => {
  const { API_BASE } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  // State matching filters
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [skinType, setSkinType] = useState(searchParams.get('skinType') || '');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('newest');

  // Trigger loading when query filters change
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (skinType) params.skinType = skinType;
      if (searchTerm) params.search = searchTerm;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      if (sort) params.sort = sort;

      const response = await axios.get(`${API_BASE}/products`, { params });
      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Run on mount and filter changes
  useEffect(() => {
    // Sync React state if URL changes externally (e.g. from navbar click)
    setCategory(searchParams.get('category') || '');
    setSkinType(searchParams.get('skinType') || '');
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [category, skinType, sort, API_BASE]); // Fetch instantly on change of category, skin concern, or sort

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Update search query param
    const currentParams = Object.fromEntries([...searchParams]);
    if (searchTerm) {
      currentParams.search = searchTerm;
    } else {
      delete currentParams.search;
    }
    setSearchParams(currentParams);
    fetchProducts();
  };

  const handlePriceFilterSubmit = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const resetFilters = () => {
    setSearchTerm('');
    setCategory('');
    setSkinType('');
    setMinPrice('');
    setMaxPrice('');
    setSort('newest');
    setSearchParams({});
  };

  const categories = ['Cleanser', 'Moisturizer', 'Sunscreen', 'Serum', 'Toner', 'Face Mask', 'Eye Cream', 'Body Lotion', 'Lip Balm'];
  const skinTypes = ['Dry', 'Oily', 'Sensitive', 'Normal', 'Combination'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      <div className="text-left space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-glow-charcoal">Clean Skincare Collection</h1>
        <p className="text-glow-charcoal/70 text-sm">Formulated to hydrate, restore, and brighten your skin naturally.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Filter Controls Column */}
        <div className="bg-white p-6 rounded-xl border border-glow-rose/25 space-y-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-glow-rose/15 pb-4">
            <span className="flex items-center font-bold text-glow-charcoal space-x-2">
              <Filter className="h-4 w-4 text-glow-gold" />
              <span>Filters</span>
            </span>
            <button
              onClick={resetFilters}
              className="text-glow-gold-dark hover:text-glow-gold text-xs font-semibold flex items-center space-x-1 transition-colors"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/80">Search</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Product name, brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-3 pr-10 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold"
              />
              <button type="submit" className="absolute right-2 top-2 p-1 text-glow-charcoal/55 hover:text-glow-gold">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Categories */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/80">Category</label>
            <div className="flex flex-col space-y-1 max-h-48 overflow-y-auto pr-1">
              <button
                onClick={() => setCategory('')}
                className={`text-left px-2.5 py-1.5 rounded-md text-sm transition-all duration-200 ${
                  category === ''
                    ? 'bg-glow-rose/40 text-glow-gold-dark font-bold'
                    : 'text-glow-charcoal/80 hover:bg-glow-peach/50'
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`text-left px-2.5 py-1.5 rounded-md text-sm transition-all duration-200 ${
                    category === cat
                      ? 'bg-glow-rose/40 text-glow-gold-dark font-bold'
                      : 'text-glow-charcoal/80 hover:bg-glow-peach/50'
                  }`}
                >
                  {cat}s
                </button>
              ))}
            </div>
          </div>

          {/* Skin Type */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/80">Skin Type</label>
            <div className="flex flex-col space-y-1">
              <button
                onClick={() => setSkinType('')}
                className={`text-left px-2.5 py-1.5 rounded-md text-sm transition-all duration-200 ${
                  skinType === ''
                    ? 'bg-glow-rose/40 text-glow-gold-dark font-bold'
                    : 'text-glow-charcoal/80 hover:bg-glow-peach/50'
                }`}
              >
                All Skin Types
              </button>
              {skinTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSkinType(type)}
                  className={`text-left px-2.5 py-1.5 rounded-md text-sm transition-all duration-200 ${
                    skinType === type
                      ? 'bg-glow-rose/40 text-glow-gold-dark font-bold'
                      : 'text-glow-charcoal/80 hover:bg-glow-peach/50'
                  }`}
                >
                  {type} Skin
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <form onSubmit={handlePriceFilterSubmit} className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/80">Price Range</label>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-2 py-1 text-sm bg-glow-cream/35 border border-glow-rose/25 rounded-md text-glow-charcoal focus:outline-none focus:border-glow-gold"
              />
              <span className="text-glow-charcoal/40 text-xs">to</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-2 py-1 text-sm bg-glow-cream/35 border border-glow-rose/25 rounded-md text-glow-charcoal focus:outline-none focus:border-glow-gold"
              />
            </div>
            <button
              type="submit"
              className="w-full py-1.5 bg-glow-gold/15 hover:bg-glow-gold/25 text-glow-gold-dark rounded-md text-xs font-semibold tracking-wide border border-glow-gold/35 transition-all duration-200"
            >
              Apply Price
            </button>
          </form>
        </div>

        {/* Catalog Grid Column */}
        <div className="lg:col-span-3 space-y-6">
          {/* Header toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white px-5 py-4 rounded-xl border border-glow-rose/25 gap-4">
            <span className="text-sm font-medium text-glow-charcoal/80 font-sans">
              Showing <span className="font-bold text-glow-gold-dark">{products.length}</span> results
            </span>

            {/* Sorting */}
            <div className="flex items-center space-x-2 self-stretch sm:self-auto justify-between sm:justify-start">
              <span className="text-xs font-bold uppercase tracking-wider text-glow-charcoal/60">Sort By:</span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-1.5 text-sm bg-glow-cream/35 border border-glow-rose/25 rounded-md text-glow-charcoal focus:outline-none focus:border-glow-gold pr-6 cursor-pointer font-medium"
                >
                  <option value="newest">Newest Arrivals</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown className="absolute right-2 top-2.5 h-4 w-4 text-glow-charcoal/50 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Product grid */}
          {loading ? (
            <div className="py-20">
              <Loader size="large" />
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-xl border border-glow-rose/25 p-16 text-center space-y-4">
              <p className="text-glow-charcoal/50 text-base font-serif italic">No skincare items match your filters.</p>
              <button
                onClick={resetFilters}
                className="bg-glow-gold text-white px-6 py-2 rounded-md font-semibold text-sm hover:bg-glow-gold-dark transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;

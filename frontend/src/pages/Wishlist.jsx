import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { Heart, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import Loader from '../components/Loader';

const Wishlist = () => {
  const { wishlistItems, loading, removeFromWishlist, moveToCart } = useWishlist();

  if (loading && wishlistItems.length === 0) {
    return (
      <div className="py-24">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in text-left">
      <div className="text-left space-y-2">
        <h1 className="font-serif text-3xl font-bold text-glow-charcoal">Your Wishlist</h1>
        <p className="text-glow-charcoal/70 text-sm">Products you saved for your skincare routine.</p>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="bg-white rounded-xl border border-glow-rose/25 p-16 text-center space-y-6 max-w-2xl mx-auto">
          <div className="p-4 bg-glow-peach/40 rounded-full inline-block text-glow-gold-dark">
            <Heart className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-bold text-glow-charcoal">Your wishlist is currently empty</h3>
            <p className="text-sm text-glow-charcoal/60">Tap the heart on any skincare product to save it here.</p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-glow-gold hover:bg-glow-gold-dark text-white px-6 py-2.5 rounded-lg font-bold shadow-md transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Discover Products</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => {
            if (!product) return null;
            return (
              <div
                key={product._id}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full border border-glow-rose/20 relative"
              >
                {/* Image */}
                <Link to={`/products/${product._id}`} className="block overflow-hidden relative aspect-square bg-glow-peach/40">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                  {/* Delete button */}
                  <button
                    onClick={() => removeFromWishlist(product._id)}
                    className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white text-glow-charcoal hover:text-red-500 rounded-full shadow-sm transition-colors duration-200 focus:outline-none"
                    title="Remove from Wishlist"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <div className="absolute top-3 left-3 bg-glow-sage text-glow-darkgreen text-xxs font-bold uppercase px-2 py-1 rounded border border-glow-rose/25">
                    {product.brand}
                  </div>
                </Link>

                {/* Details */}
                <div className="p-4 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-glow-gold-dark mb-1 font-sans">
                      <span>{product.category}</span>
                      <span className="text-xxs font-bold text-glow-charcoal/80 bg-glow-rose/30 px-1.5 py-0.5 rounded-full capitalize">
                        {product.skinType[0]} skin
                      </span>
                    </div>

                    <Link to={`/products/${product._id}`} className="block">
                      <h3 className="font-serif text-sm font-bold text-glow-charcoal group-hover:text-glow-gold transition-colors line-clamp-2 h-10">
                        {product.name}
                      </h3>
                    </Link>
                  </div>

                  <div className="mt-4 flex flex-col space-y-2">
                    <span className="font-serif font-bold text-lg text-glow-gold-dark">${product.price.toFixed(2)}</span>
                    <button
                      onClick={() => moveToCart(product._id)}
                      disabled={product.stock === 0}
                      className="w-full py-2 bg-glow-gold hover:bg-glow-gold-dark text-white rounded-lg text-xs font-bold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-1.5 focus:outline-none"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Wishlist;

import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isWishlisted = isInWishlist(product._id);

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to detail page on button click
    addToCart(product._id, 1);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product._id);
  };

  // Render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="h-3.5 w-3.5 fill-glow-gold text-glow-gold" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <span key={i} className="relative inline-block text-glow-rose">
            <Star className="h-3.5 w-3.5 text-glow-rose" />
            <span className="absolute top-0 left-0 overflow-hidden w-1/2">
              <Star className="h-3.5 w-3.5 fill-glow-gold text-glow-gold" />
            </span>
          </span>
        );
      } else {
        stars.push(<Star key={i} className="h-3.5 w-3.5 text-glow-rose" />);
      }
    }
    return stars;
  };

  return (
    <div className="group glass-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full border border-glow-rose/20 relative">
      {/* Product Image Container */}
      <Link to={`/products/${product._id}`} className="block overflow-hidden relative aspect-square bg-glow-peach/40">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-3 right-3 p-2 bg-white/80 hover:bg-white text-glow-charcoal hover:text-red-500 rounded-full shadow-sm transition-colors duration-200 focus:outline-none"
        >
          <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-glow-charcoal'}`} />
        </button>

        {/* Brand Tag & Out of Stock */}
        {product.stock === 0 ? (
          <div className="absolute top-3 left-3 bg-red-600 text-white text-xxs font-bold uppercase px-2 py-1 rounded">
            Out of stock
          </div>
        ) : product.stock <= 5 ? (
          <div className="absolute top-3 left-3 bg-amber-500 text-white text-xxs font-bold uppercase px-2 py-1 rounded">
            Only {product.stock} left
          </div>
        ) : (
          <div className="absolute top-3 left-3 bg-glow-sage text-glow-darkgreen text-xxs font-bold uppercase px-2 py-1 rounded border border-glow-rose/25">
            {product.brand}
          </div>
        )}
      </Link>

      {/* Info Content */}
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-glow-gold-dark mb-1 font-sans">
            <span>{product.category}</span>
            <div className="flex items-center space-x-1">
              <span className="text-xxs font-bold text-glow-charcoal/80 bg-glow-rose/30 px-1.5 py-0.5 rounded-full capitalize">
                {product.skinType[0]} skin
              </span>
            </div>
          </div>

          <Link to={`/products/${product._id}`} className="block">
            <h3 className="font-serif text-sm font-bold text-glow-charcoal group-hover:text-glow-gold transition-colors line-clamp-2 h-10">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center space-x-1 mt-2">
            <div className="flex">{renderStars(product.rating)}</div>
            <span className="text-xxs text-glow-charcoal/60">({product.numReviews})</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="mt-4 flex items-center justify-between">
          <span className="font-serif font-bold text-lg text-glow-gold-dark">${product.price.toFixed(2)}</span>
          <div className="flex space-x-1">
            <Link
              to={`/products/${product._id}`}
              className="p-2 border border-glow-rose/30 text-glow-charcoal hover:bg-glow-rose/10 rounded-lg transition-colors duration-200"
              title="View Details"
            >
              <Eye className="h-4 w-4" />
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="p-2 bg-glow-gold hover:bg-glow-gold-dark text-white rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              title="Add to Cart"
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

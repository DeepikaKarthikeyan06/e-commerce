import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart, Star, ShoppingBag, ArrowLeft, Plus, Minus, Check, MessageSquare } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const { user, API_BASE } = useAuth();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  
  // Review form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [addingToCartSuccess, setAddingToCartSuccess] = useState(false);

  const fetchProductDetails = async () => {
    try {
      const response = await axios.get(`${API_BASE}/products/${id}`);
      if (response.data.success) {
        setProduct(response.data.product);
        setReviews(response.data.reviews);
      }
    } catch (error) {
      console.error('Error fetching product details:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails();
  }, [id, API_BASE]);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = async () => {
    const result = await addToCart(product._id, quantity);
    if (result.success) {
      setAddingToCartSuccess(true);
      setTimeout(() => setAddingToCartSuccess(false), 3000);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');
    try {
      const response = await axios.post(`${API_BASE}/reviews/${product._id}`, { rating, comment });
      if (response.data.success) {
        setReviewSuccess('Thank you! Your review has been recorded.');
        setComment('');
        setRating(5);
        fetchProductDetails(); // Refetch to update ratings and reviews list
      }
    } catch (error) {
      setReviewError(error.response?.data?.message || 'Error submitting review');
    }
  };

  // Render stars based on rating
  const renderStars = (score, isClickable = false, size = 'h-4 w-4') => {
    const stars = [];
    const fullStars = Math.floor(score);
    const hasHalf = score % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (isClickable) {
        stars.push(
          <button
            key={i}
            type="button"
            onClick={() => setRating(i)}
            className="focus:outline-none"
          >
            <Star className={`${size} ${i <= rating ? 'fill-glow-gold text-glow-gold' : 'text-glow-rose'}`} />
          </button>
        );
      } else {
        if (i <= fullStars) {
          stars.push(<Star key={i} className={`${size} fill-glow-gold text-glow-gold`} />);
        } else if (i === fullStars + 1 && hasHalf) {
          stars.push(
            <span key={i} className="relative inline-block text-glow-rose">
              <Star className={`${size} text-glow-rose`} />
              <span className="absolute top-0 left-0 overflow-hidden w-1/2">
                <Star className={`${size} fill-glow-gold text-glow-gold`} />
              </span>
            </span>
          );
        } else {
          stars.push(<Star key={i} className={`${size} text-glow-rose`} />);
        }
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="py-24">
        <Loader size="large" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h2 className="font-serif text-2xl font-bold text-glow-charcoal">Skincare Product Not Found</h2>
        <Link to="/products" className="bg-glow-gold text-white px-6 py-2 rounded-md font-semibold text-sm">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product._id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in text-left">
      {/* Back button */}
      <div>
        <Link to="/products" className="inline-flex items-center space-x-1.5 text-glow-charcoal/70 hover:text-glow-gold transition-colors text-sm font-semibold">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Catalog</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Side: Product Image */}
        <div className="relative aspect-square bg-glow-peach/40 rounded-2xl overflow-hidden border border-glow-rose/25">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => toggleWishlist(product._id)}
            className="absolute top-4 right-4 p-3 bg-white hover:bg-glow-peach text-glow-charcoal hover:text-red-500 rounded-full shadow-md transition-colors duration-250"
          >
            <Heart className={`h-6 w-6 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-glow-charcoal'}`} />
          </button>
        </div>

        {/* Right Side: Product Details */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="bg-glow-sage text-glow-darkgreen text-xs font-bold uppercase px-2.5 py-1 rounded border border-glow-rose/25">
                {product.brand}
              </span>
              <span className="text-xs text-glow-gold-dark font-semibold capitalize bg-glow-rose/30 px-2.5 py-1 rounded-full">
                {product.skinType.join(', ')} Skin
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-glow-charcoal leading-tight">
              {product.name}
            </h1>
            
            {/* Rating Stars summary */}
            <div className="flex items-center space-x-2 pt-1">
              <div className="flex">{renderStars(product.rating, false, 'h-4 w-4')}</div>
              <span className="text-sm font-semibold text-glow-charcoal">{product.rating}</span>
              <span className="text-sm text-glow-charcoal/50">|</span>
              <span className="text-sm text-glow-charcoal/60">{reviews.length} Customer Reviews</span>
            </div>
          </div>

          <div className="border-y border-glow-rose/15 py-4">
            <span className="font-serif font-bold text-3xl text-glow-gold-dark">${product.price.toFixed(2)}</span>
            <span className="text-xs text-glow-charcoal/40 ml-2">(Inclusive of all taxes)</span>
          </div>

          {/* Stock Count */}
          <div className="text-sm">
            {product.stock === 0 ? (
              <span className="text-red-600 font-bold uppercase">Out of Stock</span>
            ) : product.stock <= 5 ? (
              <span className="text-amber-600 font-semibold">Low Stock: Only {product.stock} items left in stock!</span>
            ) : (
              <span className="text-glow-darkgreen font-semibold">In Stock ({product.stock} items available)</span>
            )}
          </div>

          {/* Action Row: Quantity Selector & Add to Cart */}
          {product.stock > 0 && (
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              {/* Quantity selector */}
              <div className="flex items-center border border-glow-rose/30 rounded-lg overflow-hidden bg-white max-w-[140px]">
                <button
                  onClick={handleDecrement}
                  className="px-3 py-3 hover:bg-glow-peach/50 text-glow-charcoal transition-colors focus:outline-none"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-bold text-sm text-glow-charcoal">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="px-3 py-3 hover:bg-glow-peach/50 text-glow-charcoal transition-colors focus:outline-none"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleAddToCart}
                className="flex-grow bg-glow-gold hover:bg-glow-gold-dark text-white px-8 py-3 rounded-lg font-bold shadow-md transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                {addingToCartSuccess ? (
                  <>
                    <Check className="h-5 w-5 text-white" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-5 w-5 text-white" />
                    <span>Add to Cart - ${(product.price * quantity).toFixed(2)}</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Tabs for Info: Description, Ingredients, Usage */}
          <div className="pt-6">
            <div className="flex border-b border-glow-rose/25 text-sm font-semibold">
              <button
                onClick={() => setActiveTab('description')}
                className={`pb-3 pr-6 focus:outline-none transition-colors border-b-2 ${
                  activeTab === 'description'
                    ? 'border-glow-gold text-glow-gold-dark'
                    : 'border-transparent text-glow-charcoal/60 hover:text-glow-charcoal'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`pb-3 px-6 focus:outline-none transition-colors border-b-2 ${
                  activeTab === 'ingredients'
                    ? 'border-b-2 border-glow-gold text-glow-gold-dark'
                    : 'border-transparent text-glow-charcoal/60 hover:text-glow-charcoal'
                }`}
              >
                Ingredients
              </button>
              <button
                onClick={() => setActiveTab('usage')}
                className={`pb-3 px-6 focus:outline-none transition-colors border-b-2 ${
                  activeTab === 'usage'
                    ? 'border-b-2 border-glow-gold text-glow-gold-dark'
                    : 'border-transparent text-glow-charcoal/60 hover:text-glow-charcoal'
                }`}
              >
                How to Use
              </button>
            </div>

            <div className="py-4 text-sm text-glow-charcoal/80 leading-relaxed font-sans min-h-[120px]">
              {activeTab === 'description' && <p>{product.description}</p>}
              {activeTab === 'ingredients' && (
                <div className="space-y-2">
                  <p className="font-bold text-glow-charcoal text-xs uppercase tracking-wider">Key Ingredients:</p>
                  <p>{product.ingredients.join(', ')}</p>
                </div>
              )}
              {activeTab === 'usage' && <p>{product.usage}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="border-t border-glow-rose/20 pt-12 space-y-8">
        <h2 className="font-serif text-2xl font-bold text-glow-charcoal flex items-center space-x-2">
          <MessageSquare className="h-5 w-5 text-glow-gold" />
          <span>Customer Feedback</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Review Listing Column */}
          <div className="lg:col-span-2 space-y-6">
            {reviews.length === 0 ? (
              <div className="bg-white p-8 rounded-xl border border-glow-rose/25 text-center">
                <p className="text-sm italic text-glow-charcoal/50">No reviews yet for this product. Be the first to review!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div key={rev._id} className="bg-white p-6 rounded-xl border border-glow-rose/25 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-glow-charcoal">{rev.name}</h4>
                        <span className="text-xxs text-glow-charcoal/50 font-sans">
                          {new Date(rev.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                      </div>
                      <div className="flex">{renderStars(rev.rating, false, 'h-3.5 w-3.5')}</div>
                    </div>
                    <p className="text-sm text-glow-charcoal/80 leading-relaxed font-sans">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Leave a Review Form Column */}
          <div className="bg-white p-6 rounded-xl border border-glow-rose/25 space-y-4">
            <h3 className="font-serif text-lg font-bold text-glow-charcoal">Write a Review</h3>
            {user ? (
              <form onSubmit={handleReviewSubmit} className="space-y-4 text-left">
                {reviewSuccess && (
                  <div className="bg-glow-sage/35 text-glow-darkgreen p-3 rounded-md text-xs font-semibold border border-glow-rose/20">
                    {reviewSuccess}
                  </div>
                )}
                {reviewError && (
                  <div className="bg-red-50 text-red-700 p-3 rounded-md text-xs font-semibold border border-red-200">
                    {reviewError}
                  </div>
                )}
                
                {/* Rating Input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Rating</label>
                  <div className="flex space-x-1">{renderStars(rating, true, 'h-5 w-5')}</div>
                </div>

                {/* Comment Input */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Your Comment</label>
                  <textarea
                    rows="4"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    placeholder="Describe your skin experience with this product..."
                    className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-glow-gold hover:bg-glow-gold-dark text-white rounded-lg text-sm font-bold shadow-md transition-colors"
                >
                  Submit Review
                </button>
              </form>
            ) : (
              <div className="p-4 bg-glow-peach/50 rounded-lg text-center space-y-3 border border-glow-rose/20">
                <p className="text-xs text-glow-charcoal/80">You must be logged in to leave a product review.</p>
                <Link
                  to="/login"
                  className="inline-block bg-glow-gold text-white px-4 py-1.5 rounded text-xs font-bold hover:bg-glow-gold-dark transition-colors"
                >
                  Log In
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;

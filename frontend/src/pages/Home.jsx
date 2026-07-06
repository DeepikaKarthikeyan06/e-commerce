import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';
import { Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Leaf, Star } from 'lucide-react';

const Home = () => {
  const { API_BASE } = useAuth();
  const [featured, setFeatured] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API_BASE}/products`);
        if (response.data.success) {
          const allProducts = response.data.products;
          // Featured: slice first 4
          setFeatured(allProducts.slice(0, 4));
          // Best sellers: sort by rating desc and slice 4
          const sorted = [...allProducts].sort((a, b) => b.rating - a.rating);
          setBestSellers(sorted.slice(0, 4));
        }
      } catch (error) {
        console.error('Error fetching products for Home:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [API_BASE]);

  const categories = [
    { name: 'Cleanser', label: 'Cleansers', img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=300&q=80' },
    { name: 'Moisturizer', label: 'Moisturizers', img: 'https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=300&q=80' },
    { name: 'Sunscreen', label: 'Sunscreens', img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=300&q=80' },
    { name: 'Serum', label: 'Serums', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=300&q=80' },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Eleanor Vance',
      role: 'Verified Buyer',
      comment: 'The Ceramide Barrier Moisturizer completely cured my dry skin patches in a week! I love the glass skin effect it gives. Customer for life.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Marcus Brody',
      role: 'Verified Buyer',
      comment: 'BHA Toner works wonders on my oily skin. Reduced blackheads significantly and is very gentle. No burning or redness.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Sofia Al-Fayed',
      role: 'Verified Buyer',
      comment: 'Finally, a mineral sunscreen with SPF 50 that actually leaves NO white cast on my dark skin tone. It feels like a primer under makeup!',
      rating: 5,
    },
  ];

  return (
    <div className="space-y-20 pb-20 animate-fade-in">
      {/* Hero Banner Section */}
      <section className="relative bg-glow-peach/60 overflow-hidden py-24 md:py-32 border-b border-glow-rose/25">
        {/* Abstract background shapes */}
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-glow-rose/40 filter blur-3xl opacity-70"></div>
        <div className="absolute left-0 bottom-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-glow-sage/30 filter blur-3xl opacity-70"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text column */}
            <div className="space-y-6 text-left">
              <div className="inline-flex items-center space-x-1.5 bg-glow-sage text-glow-darkgreen px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-glow-rose/25">
                <Sparkles className="h-3.5 w-3.5 text-glow-gold" />
                <span>Clean & Clinical Skincare</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-glow-charcoal leading-tight">
                Nourish Your Skin.<br />
                <span className="text-glow-gold-dark italic">Reveal Your Glow.</span>
              </h1>
              <p className="text-lg text-glow-charcoal/80 max-w-lg font-sans">
                Formulated by skin care specialists using organic active botanicals. Find your personalized daily routine to target acne, dryness, aging, and dark spots.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                <Link
                  to="/products"
                  className="bg-glow-gold hover:bg-glow-gold-dark text-white px-8 py-3 rounded-lg font-semibold shadow-md transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Shop Clean Beauty</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/products?skinType=Sensitive"
                  className="border border-glow-charcoal/30 hover:border-glow-gold text-glow-charcoal hover:text-glow-gold px-8 py-3 rounded-lg font-semibold transition-all duration-300 text-center"
                >
                  Sensitive Skin Routine
                </Link>
              </div>
            </div>

            {/* Visual column */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/60">
                <img
                  src="https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=800&q=80"
                  alt="Aesthetic skincare cosmetics"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-glow-rose/20 flex items-center space-x-3 animate-pulse">
                <Leaf className="h-6 w-6 text-glow-darkgreen" />
                <div className="text-left">
                  <p className="text-xs font-bold text-glow-charcoal">100% Organic Ingredients</p>
                  <p className="text-xxs text-glow-charcoal/60">Certified Vegan & Cruelty-Free</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl border border-glow-rose/20 flex flex-col items-center text-center space-y-3">
            <div className="p-3 bg-glow-sage rounded-full text-glow-darkgreen">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-glow-charcoal">Dermatologist Tested</h3>
            <p className="text-sm text-glow-charcoal/70">Each formula goes through clinical testing under supervision of top dermatologists.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-glow-rose/20 flex flex-col items-center text-center space-y-3">
            <div className="p-3 bg-glow-rose rounded-full text-glow-gold-dark">
              <Leaf className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-glow-charcoal">Clean Botanical Actives</h3>
            <p className="text-sm text-glow-charcoal/70">We exclude parabens, sulfates, and silicones, utilizing only clean plant extracts.</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-glow-rose/20 flex flex-col items-center text-center space-y-3">
            <div className="p-3 bg-glow-peach rounded-full text-glow-gold-dark">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-glow-charcoal">Ethically Sourced</h3>
            <p className="text-sm text-glow-charcoal/70">All raw materials are fair-trade sourced, with completely biodegradable packaging.</p>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-bold text-glow-charcoal">Shop by Skincare Category</h2>
          <p className="text-glow-charcoal/70 max-w-md mx-auto text-sm">Find specialized products formulated for your personal daily routine.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className="group relative rounded-xl overflow-hidden aspect-square shadow-sm hover:shadow-md transition-all duration-300"
            >
              <img
                src={cat.img}
                alt={cat.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-glow-charcoal/80 via-glow-charcoal/20 to-transparent flex items-end justify-center p-4">
                <span className="font-serif text-white font-bold tracking-wide text-lg group-hover:text-glow-gold transition-colors">
                  {cat.label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between text-left space-y-2 sm:space-y-0">
          <div>
            <h2 className="font-serif text-3xl font-bold text-glow-charcoal">Featured Skincare</h2>
            <p className="text-glow-charcoal/70 text-sm">Explore our newest additions to give your skin a natural boost.</p>
          </div>
          <Link
            to="/products"
            className="text-glow-gold hover:text-glow-gold-dark font-semibold text-sm flex items-center space-x-1 transition-colors"
          >
            <span>View all products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Best Sellers Section */}
      <section className="bg-glow-peach/25 border-y border-glow-rose/15 py-16 text-center space-y-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between text-left space-y-2 sm:space-y-0 mb-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-glow-charcoal">Best Sellers</h2>
              <p className="text-glow-charcoal/70 text-sm">Our most popular formulas backed by thousands of 5-star ratings.</p>
            </div>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials / Customer Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-bold text-glow-charcoal">Dermatologist & Customer Approved</h2>
          <p className="text-glow-charcoal/70 max-w-md mx-auto text-sm">Read stories from real people about how GlowCart transformed their skin.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-white p-8 rounded-xl border border-glow-rose/25 shadow-sm text-left flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex text-glow-gold">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-glow-gold" />
                  ))}
                </div>
                <p className="text-sm italic text-glow-charcoal/80 font-sans leading-relaxed">
                  "{test.comment}"
                </p>
              </div>
              <div className="mt-6 border-t border-glow-rose/10 pt-4 flex justify-between items-center">
                <div>
                  <h5 className="font-serif font-bold text-sm text-glow-charcoal">{test.name}</h5>
                  <p className="text-xxs text-glow-gold-dark font-semibold uppercase tracking-wider">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

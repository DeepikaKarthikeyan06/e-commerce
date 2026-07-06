import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Sparkles, Phone, MapPin, Check } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-glow-charcoal text-glow-cream/90 pt-16 pb-8 border-t-2 border-glow-rose/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-6 w-6 text-glow-gold" />
              <span className="font-serif text-2xl font-bold tracking-wide text-white">
                Glow<span className="text-glow-gold">Cart</span>
              </span>
            </div>
            <p className="text-sm text-glow-cream/70 leading-relaxed font-sans">
              Clean beauty designed for your unique skin concern. Our formulas are dermatologist-tested, cruelty-free, and crafted with high-efficacy botanical ingredients.
            </p>
            <div className="flex space-y-2 flex-col pt-2 text-sm text-glow-cream/70">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-glow-gold" />
                <span>+1 (800) GLOW-SKIN</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-glow-gold" />
                <span>742 Blossom St, Rosewood</span>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-4">Shop Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products?category=Cleanser" className="hover:text-glow-gold text-glow-cream/70 transition-colors">
                  Cleansers
                </Link>
              </li>
              <li>
                <Link to="/products?category=Moisturizer" className="hover:text-glow-gold text-glow-cream/70 transition-colors">
                  Moisturizers
                </Link>
              </li>
              <li>
                <Link to="/products?category=Sunscreen" className="hover:text-glow-gold text-glow-cream/70 transition-colors">
                  Sunscreens
                </Link>
              </li>
              <li>
                <Link to="/products?category=Serum" className="hover:text-glow-gold text-glow-cream/70 transition-colors">
                  Serums
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-glow-gold text-glow-cream/70 transition-colors">
                  All Skincare Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-4">Customer Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-glow-cream/70 hover:text-glow-gold cursor-pointer transition-colors">Shipping & Returns</span>
              </li>
              <li>
                <span className="text-glow-cream/70 hover:text-glow-gold cursor-pointer transition-colors">FAQs & Skin Care Guide</span>
              </li>
              <li>
                <span className="text-glow-cream/70 hover:text-glow-gold cursor-pointer transition-colors">Ingredient Glossary</span>
              </li>
              <li>
                <span className="text-glow-cream/70 hover:text-glow-gold cursor-pointer transition-colors">Privacy Policy</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold text-white mb-4">Join the Glow Club</h4>
            <p className="text-sm text-glow-cream/70 leading-relaxed font-sans">
              Subscribe to get skin-care tips, first access to new product drops, and 15% off your first purchase.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-2 text-glow-charcoal bg-white border border-glow-rose/25 rounded-l-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold text-sm"
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="bg-glow-gold hover:bg-glow-gold-dark text-white px-4 py-2 rounded-r-md transition-colors duration-300 flex items-center justify-center min-w-[70px]"
                >
                  {subscribed ? <Check className="h-5 w-5 text-white" /> : <Mail className="h-5 w-5 text-white" />}
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-glow-gold font-medium animate-fade-in">
                  Welcome to the Glow Club! Check your inbox.
                </p>
              )}
            </form>
          </div>
        </div>

        <hr className="border-glow-cream/10 my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-glow-cream/50 space-y-4 sm:space-y-0">
          <p>&copy; {new Date().getFullYear()} GlowCart Skincare Inc. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-glow-gold cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-glow-gold cursor-pointer transition-colors">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

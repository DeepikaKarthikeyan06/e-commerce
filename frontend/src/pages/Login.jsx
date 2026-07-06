import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      navigate('/');
    } else {
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 animate-fade-in text-left">
      <div className="bg-white p-8 rounded-2xl border border-glow-rose/25 shadow-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-glow-peach/50 rounded-full text-glow-gold">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-glow-charcoal">Welcome Back</h2>
          <p className="text-sm text-glow-charcoal/60">Log in to check out and access your orders.</p>
        </div>

        {/* Error notice */}
        {errorMsg && (
          <div className="bg-red-50 text-red-700 p-3.5 rounded-lg text-xs font-semibold border border-red-200 flex items-start space-x-2">
            <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold"
              />
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-glow-charcoal/40" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold"
              />
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-glow-charcoal/40" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-glow-gold hover:bg-glow-gold-dark text-white py-3 rounded-lg font-bold shadow-md transition-colors flex items-center justify-center space-x-2 focus:outline-none disabled:opacity-75"
          >
            <LogIn className="h-4 w-4 text-white" />
            <span>{loading ? 'Logging in...' : 'Log In'}</span>
          </button>
        </form>

        <hr className="border-glow-rose/15" />

        <p className="text-center text-sm text-glow-charcoal/70">
          New to GlowCart?{' '}
          <Link to="/register" className="text-glow-gold hover:text-glow-gold-dark font-bold underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

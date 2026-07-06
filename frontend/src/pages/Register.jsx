import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, User, Mail, Lock, UserPlus, AlertCircle } from 'lucide-react';

const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name || !email || !password || !confirmPassword) {
      setErrorMsg('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    const result = await register(name, email, password);
    if (result.success) {
      navigate('/');
    } else {
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 animate-fade-in text-left">
      <div className="bg-white p-8 rounded-2xl border border-glow-rose/25 shadow-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-glow-peach/50 rounded-full text-glow-gold">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-glow-charcoal">Create an Account</h2>
          <p className="text-sm text-glow-charcoal/60">Join the Glow Club for organic clean beauty.</p>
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
            <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Full Name</label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold"
              />
              <User className="absolute left-3 top-2.5 h-4 w-4 text-glow-charcoal/40" />
            </div>
          </div>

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
                placeholder="At least 6 characters"
                className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold focus:border-glow-gold"
              />
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-glow-charcoal/40" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Confirm Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
            <UserPlus className="h-4 w-4 text-white" />
            <span>{loading ? 'Creating account...' : 'Register'}</span>
          </button>
        </form>

        <hr className="border-glow-rose/15" />

        <p className="text-center text-sm text-glow-charcoal/70">
          Already have an account?{' '}
          <Link to="/login" className="text-glow-gold hover:text-glow-gold-dark font-bold underline">
            Log in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

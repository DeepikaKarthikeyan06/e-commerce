import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, MapPin, Phone, Save, CheckCircle, AlertCircle } from 'lucide-react';
import Loader from '../components/Loader';

const Profile = () => {
  const { user, updateProfile, loading } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Sync state with user profile details
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      if (user.shippingAddress) {
        setAddress(user.shippingAddress.address || '');
        setCity(user.shippingAddress.city || '');
        setState(user.shippingAddress.state || '');
        setZipCode(user.shippingAddress.zipCode || '');
        setCountry(user.shippingAddress.country || '');
      }
      if (user.contactDetails) {
        setPhone(user.contactDetails.phone || '');
      }
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (password && password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    const profileData = {
      name,
      email,
      shippingAddress: { address, city, state, zipCode, country },
      contactDetails: { phone },
    };

    if (password) {
      profileData.password = password;
    }

    const result = await updateProfile(profileData);
    if (result.success) {
      setSuccessMsg('Profile updated successfully!');
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => setSuccessMsg(''), 5000);
    } else {
      setErrorMsg(result.message);
    }
  };

  if (!user && loading) {
    return (
      <div className="py-24">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in text-left">
      <div className="text-left space-y-2">
        <h1 className="font-serif text-3xl font-bold text-glow-charcoal">Your Profile</h1>
        <p className="text-glow-charcoal/70 text-sm">Update your credentials and default shipping configurations.</p>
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

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Side: Credentials form */}
        <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-5">
          <h3 className="font-serif text-lg font-bold text-glow-charcoal flex items-center space-x-2 border-b border-glow-rose/15 pb-3">
            <User className="h-5 w-5 text-glow-gold" />
            <span>Login Credentials</span>
          </h3>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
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
                  className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                />
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-glow-charcoal/40" />
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xxs text-glow-charcoal/50 font-bold uppercase tracking-wider mb-2">Change Password (Optional)</p>
              <div className="grid grid-cols-1 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-glow-charcoal/70">New Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Leave blank to keep current"
                      className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                    />
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-glow-charcoal/40" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-glow-charcoal/70">Confirm New Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                    />
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-glow-charcoal/40" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Shipping address form */}
        <div className="bg-white p-6 rounded-xl border border-glow-rose/25 shadow-sm space-y-5">
          <h3 className="font-serif text-lg font-bold text-glow-charcoal flex items-center space-x-2 border-b border-glow-rose/15 pb-3">
            <MapPin className="h-5 w-5 text-glow-gold" />
            <span>Default Shipping Details</span>
          </h3>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Street Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Apartment, unit, street"
                className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York"
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">State</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="NY"
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Zip Code</label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="10001"
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Country</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="United States"
                  className="w-full px-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-glow-charcoal/70">Phone Number</label>
              <div className="relative">
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 019-2834"
                  className="w-full pl-10 pr-3 py-2 text-sm text-glow-charcoal bg-glow-cream/35 border border-glow-rose/25 rounded-md focus:outline-none focus:ring-1 focus:ring-glow-gold"
                />
                <Phone className="absolute left-3 top-2.5 h-4 w-4 text-glow-charcoal/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Action Button Centered/Bottom */}
        <div className="md:col-span-2 flex justify-center pt-2">
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-glow-gold hover:bg-glow-gold-dark text-white font-bold rounded-lg shadow-md transition-colors flex items-center space-x-2 focus:outline-none disabled:opacity-75"
          >
            <Save className="h-5 w-5 text-white" />
            <span>{loading ? 'Saving Changes...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;

import React, { useState } from 'react';
import { LogOut, UserCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandLogosPair } from '../components/BrandLogos';

export function SignInPage() {
  const { navigate, demoUser, setDemoUser, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (demoUser) {
    return (
      <div className="bg-[#F3F3F3] min-h-[75vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full border border-neutral-200 shadow-lg text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-[#0B0B0B] text-white flex items-center justify-center mx-auto">
            <UserCheck className="w-7 h-7 text-[#E50914]" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0B0B0B]">
              Welcome back, {demoUser.name}
            </h1>
            <p className="text-sm text-[#777777] mt-1">{demoUser.email}</p>
            <p className="text-xs text-[#E50914] font-semibold mt-2">
              Signed in (V1.0 Demo Account)
            </p>
          </div>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="w-full py-3 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-bold rounded-lg transition-colors"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={() => {
                setDemoUser(null);
                showToast('Signed out of demo account.', 'info');
              }}
              className="w-full py-2.5 border border-neutral-300 text-[#0B0B0B] hover:border-[#0B0B0B] text-sm font-semibold rounded-lg inline-flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    const nameFromEmail = email.split('@')[0];
    setDemoUser({
      name: nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1),
      email: email.trim(),
    });
    showToast('Signed in to demo account!');
    navigate('home');
  };

  return (
    <div className="bg-[#F3F3F3] min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full border border-neutral-200 shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogosPair theme="light" size="sm" onClick={() => navigate('home')} />
          </div>
          <h1 className="font-display text-3xl font-bold text-[#0B0B0B] pt-2">
            Sign In
          </h1>
          <p className="text-xs text-[#777777]">
            Demo sign-in for BROZZO × GENZER V1.0
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[#F3F3F3] border border-neutral-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              className="w-full bg-[#F3F3F3] border border-neutral-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914] focus:bg-white"
            />
          </div>
          {error && <p className="text-xs text-[#E50914] font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-bold rounded-lg transition-colors"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-[#777777]">
          New to BROZZO × GENZER?{' '}
          <button
            type="button"
            onClick={() => navigate('register')}
            className="font-bold text-[#E50914] hover:underline"
          >
            Create an Account
          </button>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { navigate, setDemoUser, showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Full name is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setDemoUser({ name: name.trim(), email: email.trim() });
    showToast('Demo account created! Welcome to BROZZO × GENZER.');
    navigate('home');
  };

  return (
    <div className="bg-[#F3F3F3] min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full border border-neutral-200 shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <BrandLogosPair theme="light" size="sm" onClick={() => navigate('home')} />
          </div>
          <h1 className="font-display text-3xl font-bold text-[#0B0B0B] pt-2">
            Create Account
          </h1>
          <p className="text-xs text-[#777777]">
            Join BROZZO × GENZER for exclusive drops (Demo V1.0)
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Arjun Mehta"
              className="w-full bg-[#F3F3F3] border border-neutral-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[#F3F3F3] border border-neutral-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914] focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full bg-[#F3F3F3] border border-neutral-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914] focus:bg-white"
            />
          </div>
          {error && <p className="text-xs text-[#E50914] font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-bold rounded-lg transition-colors"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-[#777777]">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('signin')}
            className="font-bold text-[#E50914] hover:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}

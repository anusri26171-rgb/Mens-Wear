import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  ChevronDown,
  Menu,
  X,
  Truck,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogosPair } from './BrandLogos';
import { COLLECTIONS } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { route, navigate, cartCount, wishlist, demoUser } = useStore();
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCollectionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleNav = (page, params = {}) => {
    navigate(page, params);
    setMobileMenuOpen(false);
    setCollectionsOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate('shop', q ? { search: q } : {});
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const isActive = (page) => route.page === page;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B0B0B] text-white shadow-lg">
      {/* Top Announcement Bar */}
      <div className="bg-[#0B0B0B] border-b border-white/10 text-[11px] sm:text-xs text-neutral-300">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-1">
          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
            <span>Free Shipping on Orders Above ₹1,999</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
            <span>Easy Returns Within 7 Days</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E50914]" aria-hidden="true" />
            <span>100% Secure Payment</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Mobile Menu Toggle + Logos */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 -ml-2 text-white hover:text-[#E50914] transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <BrandLogosPair theme="dark" size="sm" onClick={() => handleNav('home')} />
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium" aria-label="Main Navigation">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('home') ? 'text-white font-semibold' : 'text-neutral-300'
            }`}
          >
            Home
            {isActive('home') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('shop')}
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('shop') ? 'text-white font-semibold' : 'text-neutral-300'
            }`}
          >
            Shop
            {isActive('shop') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] rounded-full" />
            )}
          </button>

          {/* Collections Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCollectionsOpen((v) => !v)}
              className={`relative py-2 inline-flex items-center gap-1 transition-colors hover:text-white ${
                isActive('collections') ? 'text-white font-semibold' : 'text-neutral-300'
              }`}
              aria-expanded={collectionsOpen}
              aria-haspopup="true"
            >
              <span>Collections</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  collectionsOpen ? 'rotate-180 text-[#E50914]' : ''
                }`}
              />
              {isActive('collections') && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] rounded-full" />
              )}
            </button>

            {collectionsOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 bg-[#171717] border border-white/10 rounded-lg shadow-2xl py-2 z-50">
                <button
                  type="button"
                  onClick={() => handleNav('collections')}
                  className="w-full text-left px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#E50914] transition-colors border-b border-white/10"
                >
                  All Collections
                </button>
                {COLLECTIONS.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => handleNav('shop', { collection: col.id })}
                    className="w-full text-left px-4 py-2.5 text-sm text-neutral-300 hover:bg-white/5 hover:text-white flex items-center justify-between transition-colors"
                  >
                    <span>{col.name}</span>
                    <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 text-neutral-300">
                      {col.brand}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('new-arrivals')}
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('new-arrivals') ? 'text-white font-semibold' : 'text-neutral-300'
            }`}
          >
            New Arrivals
            {isActive('new-arrivals') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('about') ? 'text-white font-semibold' : 'text-neutral-300'
            }`}
          >
            About
            {isActive('about') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`relative py-2 transition-colors hover:text-white ${
              isActive('contact') ? 'text-white font-semibold' : 'text-neutral-300'
            }`}
          >
            Contact
            {isActive('contact') && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E50914] rounded-full" />
            )}
          </button>
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2 text-neutral-200 hover:text-[#E50914] transition-colors"
            aria-label="Search products"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => handleNav('wishlist')}
            className="relative p-2 text-neutral-200 hover:text-[#E50914] transition-colors"
            aria-label={`Wishlist (${wishlist.length} items)`}
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E50914] text-white text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('cart')}
            className="relative p-2 text-neutral-200 hover:text-[#E50914] transition-colors"
            aria-label={`Shopping Cart (${cartCount} items)`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E50914] text-white text-[10px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('signin')}
            className="p-2 text-neutral-200 hover:text-[#E50914] transition-colors inline-flex items-center gap-1.5"
            aria-label={demoUser ? `Account: ${demoUser.name}` : 'Sign In'}
          >
            {demoUser ? (
              <span className="w-7 h-7 rounded-full bg-[#E50914] text-white text-xs font-bold flex items-center justify-center">
                {demoUser.name.charAt(0).toUpperCase()}
              </span>
            ) : (
              <User className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="bg-[#171717] border-t border-white/10 py-3 px-4">
          <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto flex gap-2">
            <input
              ref={searchInputRef}
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search shirts, t-shirts, cargo pants, hoodies, jackets..."
              className="flex-1 bg-[#0B0B0B] border border-white/15 rounded-md px-4 py-2 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-[#E50914]"
            />
            <button
              type="submit"
              className="px-5 py-2 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-semibold rounded-md transition-colors"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="px-3 py-2 text-neutral-400 hover:text-white"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#171717] border-t border-white/10 px-4 py-4 space-y-1">
          {[
            { label: 'Home', page: 'home' },
            { label: 'Shop All', page: 'shop' },
            { label: 'Collections', page: 'collections' },
            { label: 'New Arrivals', page: 'new-arrivals' },
            { label: 'About Us', page: 'about' },
            { label: 'Contact Us', page: 'contact' },
            { label: 'Wishlist', page: 'wishlist' },
            { label: demoUser ? `Account (${demoUser.name})` : 'Sign In / Register', page: 'signin' },
          ].map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => handleNav(item.page)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                isActive(item.page)
                  ? 'bg-[#E50914] text-white'
                  : 'text-neutral-200 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { BrandLogosPair } from './BrandLogos';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { navigate, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [policyModal, setPolicyModal] = useState(null);

  const handleFooterSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Subscribed! Welcome to BROZZO × GENZER updates.');
    setEmail('');
  };

  const policies = {
    privacy: {
      title: 'Privacy Policy',
      body: 'BROZZO × GENZER respects your privacy. This is a V1.0 frontend demo; any cart, wishlist, or form data stays locally in your browser and is never transmitted to external servers.',
    },
    terms: {
      title: 'Terms & Conditions',
      body: 'All product prices, discounts, and availability shown on this demo storefront are illustrative. Orders placed in V1.0 do not process real payments or shipments.',
    },
    shipping: {
      title: 'Shipping Policy',
      body: 'Enjoy Free Express Shipping across India on orders above ₹1,999. Standard orders below ₹1,999 carry a flat ₹99 delivery charge. Easy 7-day returns & exchanges.',
    },
  };

  return (
    <footer className="bg-[#0B0B0B] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogosPair theme="dark" size="md" onClick={() => navigate('home')} />
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Premium menswear uniting tailored sophistication from BROZZO with bold
              street-ready energy from GENZER.
            </p>
            <div className="space-y-2 text-xs text-neutral-400 pt-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E50914]" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E50914]" />
                <span>support@brozzogenzer.demo</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E50914] shrink-0 mt-0.5" />
                <span>100 Feet Road, Indiranagar, Bengaluru 560038</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Shop', page: 'shop' },
                { label: 'Collections', page: 'collections' },
                { label: 'New Arrivals', page: 'new-arrivals' },
                { label: 'About', page: 'about' },
                { label: 'Contact', page: 'contact' },
              ].map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    onClick={() => navigate(link.page)}
                    className="hover:text-[#E50914] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-[#E50914] transition-colors"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('cart')}
                  className="hover:text-[#E50914] transition-colors"
                >
                  Track Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal('shipping')}
                  className="hover:text-[#E50914] transition-colors"
                >
                  Returns &amp; Refunds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="hover:text-[#E50914] transition-colors"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="hover:text-[#E50914] transition-colors"
                >
                  Size Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Stay Connected */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Stay Connected
            </h3>
            <p className="text-sm text-neutral-400 mb-4">
              Get exclusive offers and fresh drop updates.
            </p>
            <form onSubmit={handleFooterSubscribe} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
                className="flex-1 min-w-0 bg-[#171717] border border-white/15 rounded-l-md px-3 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#E50914]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-[#E50914] hover:bg-[#C40812] text-white px-4 rounded-r-md flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Payment Bar */}
      <div className="border-t border-white/10 bg-[#070707]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© 2025 Brozzo &amp; Genzer. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-white/20">|</span>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <span className="text-white/20">|</span>
            <button
              type="button"
              onClick={() => setPolicyModal('shipping')}
              className="hover:text-white transition-colors"
            >
              Shipping Policy
            </button>
          </div>
          <div className="flex items-center gap-2 font-bold tracking-wider">
            <span className="px-2 py-1 bg-[#171717] border border-white/10 rounded text-white">
              VISA
            </span>
            <span className="px-2 py-1 bg-[#171717] border border-white/10 rounded text-amber-400">
              MC
            </span>
            <span className="px-2 py-1 bg-[#171717] border border-white/10 rounded text-emerald-400">
              UPI
            </span>
          </div>
        </div>
      </div>

      {/* Lightweight Policy Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="bg-white text-[#0B0B0B] max-w-md w-full rounded-xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-lg font-bold mb-2">{policies[policyModal].title}</h4>
            <p className="text-sm text-[#777777] leading-relaxed mb-5">
              {policies[policyModal].body}
            </p>
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              className="w-full py-2.5 bg-[#0B0B0B] hover:bg-[#E50914] text-white text-sm font-semibold rounded-md transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}

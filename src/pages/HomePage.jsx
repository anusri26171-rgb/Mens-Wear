import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Award,
  Star,
  Mail,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, REVIEWS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { BrandLogosPair } from '../components/BrandLogos';
import { useStore } from '../context/StoreContext';

const HERO_SLIDES = [
  {
    eyebrow: 'STREETWEAR / CASUAL / URBAN',
    line1: 'BUILT FOR',
    line2Lead: 'THE',
    line2Highlight: 'REAL',
    line3: 'ONES.',
    description:
      'Premium menswear from Brozzo Mens Wear and Genzer Clothing Brand – style, comfort and attitude in every outfit.',
    image: '/images/hero-model-cutout.png',
    isCutout: true,
    primaryCta: { label: 'Shop Now', page: 'shop' },
    secondaryCta: { label: 'Explore Collections', page: 'collections' },
  },
  {
    eyebrow: 'GENZER STREET EDITION',
    line1: 'STYLE FOR',
    line2Lead: 'THE',
    line2Highlight: 'MODERN',
    line3: 'MAN.',
    description:
      'Heavyweight graphic tees, utility cargos, hoodies, and statement outerwear engineered for everyday confidence.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1400&q=85',
    primaryCta: { label: 'Shop Streetwear', page: 'shop', params: { collection: 'streetwear' } },
    secondaryCta: { label: 'New Arrivals', page: 'new-arrivals' },
  },
  {
    eyebrow: 'BROZZO MODERN TAILORING',
    line1: 'CRAFTED',
    line2Lead: 'FOR',
    line2Highlight: 'EVERY',
    line3: 'DAY.',
    description:
      'From crisp Egyptian-cotton shirts to tailored stretch chinos—elevate your everyday wardrobe effortlessly.',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
    primaryCta: { label: 'Shop Shirts & Chinos', page: 'shop', params: { category: 'Shirts' } },
    secondaryCta: { label: 'Our Story', page: 'about' },
  },
];

export default function HomePage() {
  const { navigate, showToast } = useStore();
  const [heroIndex, setHeroIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentHero = HERO_SLIDES[heroIndex];
  const currentReview = REVIEWS[reviewIndex];
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 5);

  const primaryCategories = ['T-Shirts', 'Hoodies', 'Caps', 'Jackets']
    .map((name) => CATEGORIES.find((c) => c.name === name))
    .filter(Boolean);
  const secondaryCategories = ['Shirts', 'Pants', 'Cargo Pants', 'Accessories']
    .map((name) => CATEGORIES.find((c) => c.name === name))
    .filter(Boolean);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed) {
      setNewsletterError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterEmail('');
    showToast('Thank you for subscribing to BROZZO × GENZER!');
  };

  return (
    <div>
      {/* 3. FULL-WIDTH HERO BANNER */}
      <section className="relative w-full min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] bg-gradient-to-r from-[#0B0B0B] via-[#1C1C1C] to-[#0B0B0B] text-white overflow-hidden flex items-end lg:items-center">
        {/* Subtle Urban Concrete Texture Overlay */}
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(255,255,255,0.08),transparent_55%),radial-gradient(circle_at_88%_25%,rgba(229,9,20,0.22),transparent_45%)] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* Left Copy */}
          <div className="lg:col-span-5 py-10 lg:py-16 space-y-5">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-neutral-300">
              {currentHero.eyebrow}
            </p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-bold uppercase tracking-tight leading-[0.98]">
              <span className="block">{currentHero.line1}</span>
              <span className="block">
                {currentHero.line2Lead}{' '}
                <span className="text-[#E50914] italic">{currentHero.line2Highlight}</span>
              </span>
              <span className="block">{currentHero.line3}</span>
            </h1>

            <p className="text-neutral-200 text-sm sm:text-base max-w-md leading-relaxed">
              {currentHero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  navigate(currentHero.primaryCta.page, currentHero.primaryCta.params || {})
                }
                className="px-6 py-3 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors shadow-lg shadow-[#E50914]/25"
              >
                <span>{currentHero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate(
                    currentHero.secondaryCta.page,
                    currentHero.secondaryCta.params || {}
                  )
                }
                className="px-6 py-3 bg-black/30 border border-white/50 hover:border-white hover:bg-white/10 text-white text-sm font-semibold rounded-md transition-colors"
              >
                {currentHero.secondaryCta.label}
              </button>
            </div>

            {/* Bottom-left Slider Indicators */}
            <div className="flex items-center gap-2 pt-4">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setHeroIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1 rounded-full transition-all ${
                    idx === heroIndex ? 'w-7 bg-[#E50914]' : 'w-5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Center Complete Male Model */}
          <div
            className={`lg:col-span-4 flex justify-center ${
              heroIndex === 2 ? 'self-center py-6 lg:py-0' : 'self-end'
            }`}
          >
            <img
              src={currentHero.image}
              alt="BROZZO x GENZER Men's Streetwear"
              className={
                heroIndex === 2
                  ? 'w-full max-w-[360px] sm:max-w-[400px] lg:max-w-none h-[360px] sm:h-[420px] lg:h-[440px] object-cover object-top rounded-2xl border border-white/10 shadow-2xl transition-all duration-700'
                  : 'h-[380px] sm:h-[460px] lg:h-[550px] w-auto object-contain object-bottom drop-shadow-2xl transition-all duration-700'
              }
            />
          </div>

          {/* Right Prominent BROZZO x GENZER Branding */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-center justify-center gap-3 select-none pointer-events-none">
            <img
              src="/images/genzer-logo.png"
              alt="GENZER Clothing Brand"
              className="w-44 h-auto object-contain opacity-90"
            />
            <div className="text-center font-display font-bold italic tracking-wider text-white/35 leading-none">
              <span className="block text-4xl">BROZZO</span>
              <span className="block text-lg text-[#E50914]/80 my-1">×</span>
              <span className="block text-4xl">GENZER</span>
            </div>
          </div>
        </div>

        {/* Subtle Edge Slider Arrows */}
        <button
          type="button"
          onClick={() =>
            setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous hero slide"
          className="hidden xl:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-[#E50914] border border-white/15 items-center justify-center text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next hero slide"
          className="hidden xl:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-[#E50914] border border-white/15 items-center justify-center text-white transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      {/* 4. SHOP BY CATEGORY */}
      <section className="bg-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#0B0B0B]">
              Shop by <span className="text-[#E50914]">Category</span>
            </h2>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="text-xs sm:text-sm font-semibold text-[#0B0B0B] hover:text-[#E50914] inline-flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Primary 4-Card Row Matching Reference Screenshot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {primaryCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate('shop', { category: cat.id })}
                className="group relative h-60 sm:h-64 w-full rounded-lg overflow-hidden bg-[#171717] text-left shadow-sm"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                    {cat.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs text-neutral-300 group-hover:text-[#E50914] mt-0.5 transition-colors">
                    <span>Shop Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Remaining Men's Wear Categories: Shirts, Pants, Cargo Pants, Accessories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {secondaryCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate('shop', { category: cat.id })}
                className="group relative h-36 w-full rounded-lg overflow-hidden bg-[#171717] text-left shadow-sm"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/25 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <h3 className="font-display text-base font-bold uppercase tracking-wide">
                      {cat.name}
                    </h3>
                    <span className="text-[11px] text-neutral-300">{cat.tagline}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-[#E50914] transition-colors">
                    <span>Shop Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FULL-WIDTH NEW ARRIVALS PROMOTIONAL BANNER ("FRESH DROPS") */}
      <section className="relative w-full min-h-[340px] lg:min-h-[380px] bg-[#E8E8E8] border-y border-neutral-200 overflow-hidden flex items-center">
        {/* Sharp High-Res Model Photograph */}
        <img
          src="https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1100&q=85"
          alt="New Arrivals Fresh Drops"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />

        {/* Smooth Light Edge Fades for Left Copy & Right Brand Logos */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#F3F3F3] via-transparent to-[#F3F3F3] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* Left Copy */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#0B0B0B]">
              NEW ARRIVALS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95] text-[#0B0B0B]">
              FRESH{' '}
              <span className="text-[#E50914] italic block">DROPS</span>
            </h2>
            <ul className="space-y-1.5 text-sm text-[#0B0B0B] font-medium pt-1">
              <li className="flex items-center gap-2">
                <span className="text-[#E50914] font-bold">/</span>
                <span>Limited Collections</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#E50914] font-bold">/</span>
                <span>Streetwear Fits</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#E50914] font-bold">/</span>
                <span>Premium Quality</span>
              </li>
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('new-arrivals')}
                className="px-6 py-2.5 bg-[#0B0B0B] hover:bg-[#E50914] text-white text-xs font-bold rounded-md inline-flex items-center gap-2 transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5" />

          {/* Right Brand Statement + Official Logos */}
          <div className="lg:col-span-3 flex flex-col items-start lg:items-end text-left lg:text-right gap-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase italic leading-tight text-[#0B0B0B]">
              SAME MINDSET.
              <br />
              DIFFERENT
              <br />
              ENERGY.
            </h3>
            <span className="w-8 h-0.5 bg-[#E50914]" />
            <BrandLogosPair theme="light" size="sm" onClick={() => navigate('new-arrivals')} />
          </div>
        </div>
      </section>

      {/* 6. FOUR SHOPPING BENEFIT CARDS */}
      <section className="bg-white border-b border-neutral-200 py-7">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'Above ₹1,999' },
            { icon: ShieldCheck, title: 'Secure Payments', desc: '100% Safe & Encrypted' },
            { icon: RotateCcw, title: 'Easy Returns', desc: 'Within 7 Days' },
            { icon: Award, title: 'Premium Quality', desc: 'Built to Last' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full border border-neutral-200 bg-[#F3F3F3] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#0B0B0B]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B0B0B]">{item.title}</h3>
                  <p className="text-xs text-[#777777]">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. FEATURED PRODUCTS (5-Card Row) */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#0B0B0B]">
              Featured <span className="text-[#E50914]">Products</span>
            </h2>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="text-xs sm:text-sm font-semibold text-[#0B0B0B] hover:text-[#E50914] inline-flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. ABOUT OUR BRAND & CUSTOMER REVIEWS (Two-Column Layout) */}
      <section className="bg-[#0B0B0B] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* About Our Brand */}
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-7 border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="flex-1 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                About Our Brand
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                More Than{' '}
                <span className="text-[#E50914] italic block">Just Clothing</span>
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                At Brozzo &amp; Genzer, we believe in style, confidence and individuality.
                Step into premium menswear crafted for the modern man.
              </p>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="px-5 py-2.5 bg-white text-[#0B0B0B] hover:bg-[#E50914] hover:text-white text-xs font-bold rounded-md inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="w-full sm:w-44 h-52 rounded-xl overflow-hidden shrink-0 border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80"
                alt="Brozzo and Genzer Brand Portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Customer Reviews */}
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between bg-[#171717]/70">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                Customer Reviews
              </p>
              <blockquote className="mt-4 text-lg sm:text-xl italic font-medium text-white leading-relaxed">
                &ldquo;{currentReview.quote}&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={currentReview.avatar}
                  alt={currentReview.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#E50914]"
                />
                <div>
                  <p className="text-sm font-bold text-white">{currentReview.name}</p>
                  <p className="text-xs text-neutral-400">{currentReview.role}</p>
                  <div className="flex items-center gap-0.5 mt-1">
                    {Array.from({ length: currentReview.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)
                  }
                  aria-label="Previous review"
                  className="w-9 h-9 rounded-full border border-white/20 hover:border-[#E50914] hover:bg-[#E50914] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setReviewIndex((prev) => (prev + 1) % REVIEWS.length)}
                  aria-label="Next review"
                  className="w-9 h-9 rounded-full border border-white/20 hover:border-[#E50914] hover:bg-[#E50914] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5 mt-6">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setReviewIndex(idx)}
                  aria-label={`Review ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === reviewIndex ? 'w-6 bg-[#E50914]' : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION */}
      <section className="bg-gradient-to-r from-[#E50914] via-[#171717] to-[#0B0B0B] text-white py-7 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-lg bg-black/30 border border-white/20 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-xs text-white/80">
                Get the latest drops, offers and collection updates.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleNewsletterSubmit}
            noValidate
            className="w-full lg:w-auto flex-1 max-w-md"
          >
            <div className="flex">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError('');
                }}
                placeholder="Enter your email address"
                aria-label="Newsletter email address"
                className="flex-1 min-w-0 bg-[#0B0B0B]/90 border border-white/20 rounded-l-md px-4 py-2.5 text-sm text-white placeholder-neutral-400 focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-bold rounded-r-md transition-colors shrink-0 border border-l-0 border-white/20"
              >
                Subscribe
              </button>
            </div>
            {newsletterError && (
              <p className="text-xs text-red-200 mt-1.5 font-medium">{newsletterError}</p>
            )}
          </form>

          <div className="flex items-center gap-2.5 text-xs text-neutral-300">
            <span className="font-semibold">Follow Us</span>
            {['FB', 'IG', 'YT', 'X'].map((social) => (
              <button
                key={social}
                type="button"
                onClick={() => showToast(`Opening BROZZO × GENZER on ${social}`, 'info')}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E50914] text-white font-bold flex items-center justify-center transition-colors"
                aria-label={`Follow on ${social}`}
              >
                {social}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

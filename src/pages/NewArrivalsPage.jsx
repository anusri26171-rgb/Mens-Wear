import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function NewArrivalsPage() {
  const [brandFilter, setBrandFilter] = useState('All');

  const newItems = PRODUCTS.filter((p) => {
    if (!p.isNewArrival) return false;
    if (brandFilter !== 'All' && p.brand !== brandFilter) return false;
    return true;
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-gradient-to-r from-[#0B0B0B] via-[#171717] to-[#E50914]/90 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-neutral-300">
              SEASON 2026
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase mt-1">
              Fresh <span className="text-[#E50914] bg-white px-2 rounded-sm">Drops</span>
            </h1>
            <p className="text-sm text-neutral-200 mt-2">
              The latest shirts, oversized tees, jackets, and hoodies from BROZZO &amp; GENZER.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {['All', 'BROZZO', 'GENZER'].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrandFilter(b)}
                className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                  brandFilter === b
                    ? 'bg-[#E50914] text-white'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

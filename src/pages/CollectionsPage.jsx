import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export default function CollectionsPage() {
  const { navigate } = useStore();

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#0B0B0B] text-white py-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E50914]">
            CURATED CAPSULES
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase mt-1">
            Signature <span className="text-[#E50914] italic">Collections</span>
          </h1>
          <p className="text-sm text-neutral-300 mt-2 max-w-2xl">
            Explore distinct style worlds crafted by BROZZO Men&apos;s Wear and GENZER
            Clothing Brand.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className="group relative rounded-2xl overflow-hidden bg-[#0B0B0B] text-white min-h-[300px] flex items-end shadow-lg"
            >
              <img
                src={col.image}
                alt={col.name}
                className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/50 to-transparent" />
              <div className="relative z-10 p-7 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-1 bg-[#E50914] text-white text-[10px] font-bold uppercase tracking-widest rounded mb-2">
                    {col.brand} · {col.badge}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">
                    {col.name}
                  </h2>
                  <p className="text-sm text-neutral-300 mt-1 max-w-md">
                    {col.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('shop', { collection: col.id })}
                  className="px-5 py-2.5 bg-white text-[#0B0B0B] hover:bg-[#E50914] hover:text-white text-xs font-bold rounded-md inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Highlighted Collection Pieces */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0B0B] mb-6">
            Collection <span className="text-[#E50914] italic">Highlights</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {PRODUCTS.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

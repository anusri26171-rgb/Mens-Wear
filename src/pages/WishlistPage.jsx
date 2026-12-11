import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export default function WishlistPage() {
  const { wishlist, navigate } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#0B0B0B] text-white py-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E50914]">
              SAVED FOR LATER
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase mt-1">
              Your Wishlist ({savedProducts.length})
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {savedProducts.length === 0 ? (
          <div className="bg-[#F3F3F3] rounded-2xl p-12 text-center max-w-lg mx-auto space-y-4">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto shadow-sm">
              <Heart className="w-7 h-7 text-[#E50914]" />
            </div>
            <h2 className="text-xl font-bold text-[#0B0B0B]">
              Your wishlist is empty
            </h2>
            <p className="text-sm text-[#777777]">
              Tap the heart icon on any BROZZO or GENZER piece to save it here.
            </p>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="px-6 py-3 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors"
            >
              <span>Explore Shop</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

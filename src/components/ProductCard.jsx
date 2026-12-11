import React, { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { navigate, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || 'Default'
  );
  const wishlisted = isWishlisted(product.id);

  const openDetails = () => {
    navigate('product', { id: product.id });
  };

  return (
    <div className="group bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image Box */}
      <div className="relative bg-[#F3F3F3] aspect-[4/3.6] overflow-hidden">
        <button
          type="button"
          onClick={openDetails}
          className="w-full h-full block focus:outline-none"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain p-1.5 transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        {/* Brand Pill */}
        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#0B0B0B]/85 text-white rounded">
          {product.brand}
        </span>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors ${
            wishlisted
              ? 'bg-[#E50914] text-white'
              : 'bg-white/90 text-[#0B0B0B] hover:text-[#E50914]'
          }`}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/55 flex items-center justify-center">
            <span className="px-3 py-1 bg-[#0B0B0B] text-white text-xs font-bold uppercase tracking-wider rounded">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <button
            type="button"
            onClick={openDetails}
            className="text-left text-sm font-semibold text-[#0B0B0B] hover:text-[#E50914] transition-colors line-clamp-1 w-full"
          >
            {product.name}
          </button>

          {/* Price Row */}
          <div className="mt-1.5 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-[#0B0B0B]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#777777] line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <span className="px-1.5 py-0.5 bg-[#E50914] text-white text-[10px] font-bold rounded">
              -{product.discount}%
            </span>
          </div>

          {/* Color Indicators */}
          <div className="mt-2.5 flex items-center gap-1.5">
            {product.colors.map((c) => {
              const active = selectedColor === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  title={c.name}
                  aria-label={`Select colour ${c.name}`}
                  className={`w-4 h-4 rounded-full border transition-transform ${
                    active
                      ? 'ring-2 ring-[#E50914] ring-offset-1 scale-110 border-neutral-400'
                      : 'border-neutral-300 hover:scale-110'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() =>
              addToCart(product, {
                color: selectedColor,
                size: product.sizes[0],
              })
            }
            className="flex-1 bg-[#E50914] hover:bg-[#C40812] disabled:bg-neutral-300 disabled:cursor-not-allowed text-white text-xs font-semibold py-2.5 px-3 rounded-md inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            className={`p-2 rounded-md border transition-colors ${
              wishlisted
                ? 'border-[#E50914] text-[#E50914] bg-red-50'
                : 'border-neutral-200 text-[#0B0B0B] hover:border-[#E50914] hover:text-[#E50914]'
            }`}
            aria-label="Toggle wishlist"
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}

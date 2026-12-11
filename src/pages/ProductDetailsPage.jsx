import React, { useState, useEffect } from 'react';
import { Heart, ShoppingCart, ArrowLeft, CheckCircle2, Truck, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

const STANDARD_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export default function ProductDetailsPage() {
  const { route, navigate, addToCart, toggleWishlist, isWishlisted } = useStore();
  const product =
    PRODUCTS.find((p) => p.id === route.params?.id) || PRODUCTS[0];

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || 'Default'
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImage(0);
    setSelectedSize(product.sizes[0] || 'M');
    setSelectedColor(product.colors[0]?.name || 'Default');
    setQuantity(1);
  }, [product]);

  const wishlisted = isWishlisted(product.id);
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand)
  ).slice(0, 4);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#777777] hover:text-[#E50914] mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#F3F3F3] rounded-2xl overflow-hidden aspect-[4/4.4] border border-neutral-200">
              <img
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === idx
                        ? 'border-[#E50914] scale-105'
                        : 'border-neutral-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2.5 py-1 bg-[#0B0B0B] text-white text-xs font-bold uppercase tracking-wider rounded">
                  {product.brand}
                </span>
                <span className="text-xs font-semibold text-[#777777] uppercase tracking-wider">
                  {product.category}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B0B0B]">
                {product.name}
              </h1>
            </div>

            {/* Pricing */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold text-[#0B0B0B]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-lg text-[#777777] line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="px-2.5 py-1 bg-[#E50914] text-white text-xs font-bold rounded">
                SAVE {product.discount}%
              </span>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 text-sm font-semibold">
              <CheckCircle2
                className={`w-4 h-4 ${
                  product.inStock ? 'text-emerald-600' : 'text-[#E50914]'
                }`}
              />
              <span className={product.inStock ? 'text-emerald-700' : 'text-[#E50914]'}>
                {product.inStock
                  ? `In Stock (${product.stockCount} units available)`
                  : 'Currently Out of Stock'}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
              {product.description}
            </p>

            {/* Colour Selector */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-2.5">
                Colour: <span className="text-[#E50914]">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      aria-label={`Select colour ${c.name}`}
                      className={`w-8 h-8 rounded-full border transition-transform ${
                        active
                          ? 'ring-2 ring-[#E50914] ring-offset-2 scale-110 border-neutral-400'
                          : 'border-neutral-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-2.5">
                Select Size: <span className="text-[#E50914]">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {STANDARD_SIZES.map((sz) => {
                  const available = product.sizes.includes(sz);
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={!available}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-12 h-11 rounded-lg text-sm font-bold border transition-colors ${
                        !available
                          ? 'bg-neutral-100 text-neutral-300 border-neutral-200 cursor-not-allowed line-through'
                          : active
                          ? 'bg-[#0B0B0B] text-white border-[#0B0B0B]'
                          : 'bg-white text-[#0B0B0B] border-neutral-300 hover:border-[#E50914]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-neutral-300 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 text-base font-bold text-[#0B0B0B] hover:bg-[#F3F3F3]"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-4 py-3 text-sm font-bold min-w-[44px] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="px-4 py-3 text-base font-bold text-[#0B0B0B] hover:bg-[#F3F3F3]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  addToCart(product, {
                    size: selectedSize,
                    color: selectedColor,
                    quantity,
                  })
                }
                className="flex-1 min-w-[180px] bg-[#E50914] hover:bg-[#C40812] disabled:bg-neutral-300 text-white font-bold text-sm py-3.5 px-6 rounded-lg inline-flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#E50914]/20"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 rounded-lg border transition-colors ${
                  wishlisted
                    ? 'border-[#E50914] bg-red-50 text-[#E50914]'
                    : 'border-neutral-300 text-[#0B0B0B] hover:border-[#E50914] hover:text-[#E50914]'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Delivery Info */}
            <div className="bg-[#F3F3F3] rounded-xl p-4 space-y-2.5 text-xs text-[#0B0B0B] border border-neutral-200">
              <div className="flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-[#E50914]" />
                <span>Free delivery on orders above ₹1,999.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <RotateCcw className="w-4 h-4 text-[#E50914]" />
                <span>7-day easy return and size exchange guarantee.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-neutral-200">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0B0B] mb-7">
              Related <span className="text-[#E50914] italic">Products</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

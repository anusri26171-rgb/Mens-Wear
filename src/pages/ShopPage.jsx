import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export default function ShopPage() {
  const { route } = useStore();
  const [search, setSearch] = useState(route.params?.search || '');
  const [selectedCategory, setSelectedCategory] = useState(
    route.params?.category || 'All'
  );
  const [selectedCollection, setSelectedCollection] = useState(
    route.params?.collection || 'All'
  );
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [maxPrice, setMaxPrice] = useState(5000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(8);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSearch(route.params?.search || '');
    setSelectedCategory(route.params?.category || 'All');
    setSelectedCollection(route.params?.collection || 'All');
    setVisibleCount(8);
  }, [route.params]);

  const availableColors = useMemo(() => {
    const map = new Map();
    PRODUCTS.forEach((p) => {
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      });
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, []);

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedCollection !== 'All' && p.collection !== selectedCollection)
        return false;
      if (selectedSize !== 'All' && !p.sizes.includes(selectedSize)) return false;
      if (
        selectedColor !== 'All' &&
        !p.colors.some((c) => c.name === selectedColor)
      ) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (inStockOnly && !p.inStock) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const haystack = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return list;
  }, [
    selectedCategory,
    selectedCollection,
    selectedSize,
    selectedColor,
    maxPrice,
    inStockOnly,
    search,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedCollection('All');
    setSelectedSize('All');
    setSelectedColor('All');
    setMaxPrice(5000);
    setInStockOnly(false);
    setSortBy('featured');
    setVisibleCount(8);
  };

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="bg-white min-h-screen">
      {/* Page Banner */}
      <div className="bg-[#0B0B0B] text-white py-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E50914]">
              BROZZO × GENZER STORE
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase mt-1">
              Shop All Menswear
            </h1>
          </div>
          <p className="text-sm text-neutral-400">
            Showing {displayedProducts.length} of {filteredProducts.length} products
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Top Search + Sort + Mobile Filter Toggle */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, brands, categories..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#F3F3F3] border border-neutral-200 rounded-lg text-sm text-[#0B0B0B] focus:outline-none focus:border-[#E50914] focus:bg-white"
            />
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-neutral-300 rounded-lg text-sm font-semibold text-[#0B0B0B]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="shop-sort" className="text-xs font-semibold text-[#777777]">
                Sort by:
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#F3F3F3] border border-neutral-200 rounded-lg px-3 py-2 text-sm font-medium text-[#0B0B0B] focus:outline-none focus:border-[#E50914]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          {/* Sidebar Filters */}
          <aside
            className={`lg:col-span-3 space-y-6 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="bg-[#F3F3F3] rounded-xl p-5 space-y-6 border border-neutral-200/80">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B0B0B]">
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#E50914] hover:underline inline-flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Category Filter */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#777777] mb-2.5">
                  Category
                </h3>
                <div className="space-y-1.5">
                  {['All', ...CATEGORIES.map((c) => c.name)].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${
                        selectedCategory === cat
                          ? 'bg-[#0B0B0B] text-white font-semibold'
                          : 'text-[#0B0B0B] hover:bg-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#777777] mb-2.5">
                  Size
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['All', ...ALL_SIZES].map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-colors ${
                        selectedSize === size
                          ? 'bg-[#E50914] text-white border-[#E50914]'
                          : 'bg-white text-[#0B0B0B] border-neutral-300 hover:border-[#0B0B0B]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colour Filter */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#777777] mb-2.5">
                  Colour
                </h3>
                <div className="flex flex-wrap gap-2 items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedColor('All')}
                    className={`px-2.5 py-1 rounded text-xs font-semibold border ${
                      selectedColor === 'All'
                        ? 'bg-[#0B0B0B] text-white border-[#0B0B0B]'
                        : 'bg-white text-[#0B0B0B] border-neutral-300'
                    }`}
                  >
                    All
                  </button>
                  {availableColors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      aria-label={`Filter by ${c.name}`}
                      className={`w-6 h-6 rounded-full border transition-transform ${
                        selectedColor === c.name
                          ? 'ring-2 ring-[#E50914] ring-offset-2 scale-110 border-neutral-500'
                          : 'border-neutral-300 hover:scale-110'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#777777]">
                    Max Price
                  </h3>
                  <span className="text-xs font-bold text-[#0B0B0B]">
                    ₹{maxPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#E50914]"
                />
                <div className="flex justify-between text-[11px] text-[#777777] mt-1">
                  <span>₹500</span>
                  <span>₹5,000</span>
                </div>
              </div>

              {/* Availability */}
              <label className="flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#0B0B0B]">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 accent-[#E50914] rounded"
                />
                <span>In Stock Only</span>
              </label>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {displayedProducts.length === 0 ? (
              <div className="bg-[#F3F3F3] rounded-2xl p-12 text-center space-y-4">
                <p className="text-lg font-bold text-[#0B0B0B]">
                  No matching products found
                </p>
                <p className="text-sm text-[#777777]">
                  Try adjusting your category, size, colour, or price filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-[#E50914] text-white text-sm font-semibold rounded-md"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {visibleCount < filteredProducts.length && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 8)}
                      className="px-8 py-3 bg-[#0B0B0B] hover:bg-[#E50914] text-white text-sm font-semibold rounded-md transition-colors"
                    >
                      Load More Products ({filteredProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

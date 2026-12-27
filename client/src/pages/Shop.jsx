import { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import api from '../services/api';
import { useSite } from '../context/SiteContext';
import { formatINR } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import QuickViewModal from '../components/QuickViewModal';

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const COLOR_SWATCHES = [
  { name: 'Ivory', hex: '#FAF8F5' },
  { name: 'Espresso', hex: '#2C221E' },
  { name: 'Antique Gold', hex: '#B89758' },
  { name: 'Sindoor Red', hex: '#8B2626' },
  { name: 'Emerald', hex: '#234D3C' },
  { name: 'Warm Beige', hex: '#F2ECE4' },
];

export default function Shop() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { categories } = useSite();

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const selectedCategory = slug || searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';
  const maxPrice = Number(searchParams.get('maxPrice') || 60000);
  const selectedSizes = useMemo(
    () => (searchParams.get('sizes') ? searchParams.get('sizes').split(',') : []),
    [searchParams]
  );
  const selectedColors = useMemo(
    () => (searchParams.get('colors') ? searchParams.get('colors').split(',') : []),
    [searchParams]
  );
  const minRating = searchParams.get('minRating') || '';
  const sortBy = searchParams.get('sort') || 'newest';

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || (Array.isArray(value) && value.length === 0)) {
      next.delete(key);
    } else if (Array.isArray(value)) {
      next.set(key, value.join(','));
    } else {
      next.set(key, String(value));
    }
    setSearchParams(next);
  };

  const toggleArrayParam = (key, currentArr, item) => {
    const exists = currentArr.includes(item);
    const updated = exists ? currentArr.filter((i) => i !== item) : [...currentArr, item];
    updateParam(key, updated);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  useEffect(() => {
    setLoading(true);
    const params = {
      sort: sortBy,
      limit: 48,
    };
    if (selectedCategory && selectedCategory !== 'all') params.category = selectedCategory;
    if (searchQuery) params.search = searchQuery;
    if (maxPrice < 60000) params.maxPrice = maxPrice;
    if (selectedSizes.length) params.sizes = selectedSizes.join(',');
    if (selectedColors.length) params.colors = selectedColors.join(',');
    if (minRating) params.minRating = minRating;

    api
      .get('/products', { params })
      .then(({ data }) => {
        setProducts(data.products || []);
        setTotal(data.total || 0);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedCategory, searchQuery, maxPrice, selectedSizes, selectedColors, minRating, sortBy]);

  const FilterPanel = () => (
    <div className="space-y-8">
      {/* Category */}
      {!slug && (
        <div>
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#2C221E] font-medium mb-3.5">
            Category
          </h4>
          <div className="space-y-2">
            <button
              onClick={() => updateParam('category', 'all')}
              className={`block text-xs tracking-wide transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'text-[#B89758] font-medium'
                  : 'text-[#6E625B] hover:text-[#2C221E]'
              }`}
            >
              All Collections
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => updateParam('category', cat.slug)}
                className={`block text-xs tracking-wide transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'text-[#B89758] font-medium'
                    : 'text-[#6E625B] hover:text-[#2C221E]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Slider */}
      <div className="border-t border-[#E5DDD3] pt-6">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#2C221E] font-medium">
            Max Price
          </h4>
          <span className="text-xs font-medium text-[#2C221E]">{formatINR(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={3000}
          max={60000}
          step={1000}
          value={maxPrice}
          onChange={(e) => updateParam('maxPrice', e.target.value)}
          className="w-full accent-[#B89758] cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-[#6E625B] mt-1">
          <span>₹3,000</span>
          <span>₹60,000+</span>
        </div>
      </div>

      {/* Sizes */}
      <div className="border-t border-[#E5DDD3] pt-6">
        <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#2C221E] font-medium mb-3.5">
          Size
        </h4>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((sz) => {
            const active = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                onClick={() => toggleArrayParam('sizes', selectedSizes, sz)}
                className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2C221E] text-[#FAF8F5] border-[#2C221E]'
                    : 'border-[#E5DDD3] text-[#2C221E] hover:border-[#2C221E]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colors */}
      <div className="border-t border-[#E5DDD3] pt-6">
        <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#2C221E] font-medium mb-3.5">
          Color Palette
        </h4>
        <div className="flex flex-wrap gap-2.5">
          {COLOR_SWATCHES.map((c) => {
            const active = selectedColors.includes(c.name);
            return (
              <button
                key={c.name}
                onClick={() => toggleArrayParam('colors', selectedColors, c.name)}
                title={c.name}
                className={`w-7 h-7 rounded-full border transition-all cursor-pointer ${
                  active
                    ? 'ring-2 ring-[#2C221E] ring-offset-2 ring-offset-[#FAF8F5]'
                    : 'border-[#E5DDD3]'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="border-t border-[#E5DDD3] pt-6">
        <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#2C221E] font-medium mb-3.5">
          Minimum Rating
        </h4>
        <div className="space-y-2">
          {[4, 3].map((r) => (
            <button
              key={r}
              onClick={() => updateParam('minRating', minRating === String(r) ? '' : r)}
              className={`flex items-center gap-1.5 text-xs cursor-pointer ${
                minRating === String(r) ? 'text-[#B89758] font-medium' : 'text-[#6E625B]'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-[#B89758] text-[#B89758]" />
              <span>{r}.0 &amp; above</span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={clearAllFilters}
        className="w-full border border-[#E5DDD3] py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#6E625B] hover:text-[#2C221E] hover:border-[#2C221E] transition-colors cursor-pointer"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Header */}
      <div className="border-b border-[#E5DDD3] pb-8 mb-10">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-2">
          VEDARA Showcase
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2C221E]">
          {activeCategoryObj ? activeCategoryObj.name : 'All Collections'}
        </h1>
        {activeCategoryObj?.description && (
          <p className="text-sm text-[#6E625B] max-w-2xl mt-2.5 leading-relaxed">
            {activeCategoryObj.description}
          </p>
        )}
        {searchQuery && (
          <div className="mt-3 inline-flex items-center gap-2 bg-[#F2ECE4] px-3 py-1.5 text-xs">
            <span>Search: &ldquo;{searchQuery}&rdquo;</span>
            <button
              onClick={() => updateParam('search', '')}
              className="text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 border border-[#E5DDD3] px-4 py-2 text-xs uppercase tracking-[0.16em] cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
          </button>
          <p className="text-xs text-[#6E625B]">
            Showing <span className="text-[#2C221E] font-medium">{total}</span>{' '}
            {total === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <select
          value={sortBy}
          onChange={(e) => updateParam('sort', e.target.value)}
          aria-label="Sort products"
          className="bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#2C221E] focus:outline-none focus:border-[#2C221E] cursor-pointer"
        >
          <option value="newest">New Arrivals</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <FilterPanel />
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="border border-[#E5DDD3] bg-[#F2ECE4]/50 p-12 text-center">
              <p className="font-serif text-3xl text-[#2C221E] mb-2">
                No pieces match your selection
              </p>
              <p className="text-xs text-[#6E625B] mb-6">
                Try adjusting your price range, size, or color filters to explore more of the atelier.
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-[#2C221E] text-[#FAF8F5] px-7 py-3 text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-7">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 z-50 bg-[#2C221E]/50 backdrop-blur-sm flex justify-start lg:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-80 max-w-full bg-[#FAF8F5] h-full overflow-y-auto p-6"
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E5DDD3]">
                <h3 className="font-serif text-2xl">Refine Selection</h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 text-[#6E625B] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterPanel />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

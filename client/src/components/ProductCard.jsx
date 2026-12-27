import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, Star } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { formatINR, getDiscountPercentage, getEffectivePrice } from '../utils/formatters';

export default function ProductCard({ product, onQuickView }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [hovered, setHovered] = useState(false);

  const wishlisted = isWishlisted(product._id);
  const primaryImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80';
  const secondaryImage = product.images?.[1]?.url || primaryImage;
  const discountPct = getDiscountPercentage(product.price, product.discountPrice);
  const effectivePrice = getEffectivePrice(product);

  return (
    <div
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2ECE4]">
        <Link to={`/product/${product.slug || product._id}`} className="block w-full h-full">
          <img
            src={hovered && secondaryImage !== primaryImage ? secondaryImage : primaryImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Discount / New Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {discountPct > 0 && (
            <span className="bg-[#2C221E] text-[#FAF8F5] text-[10px] tracking-[0.14em] uppercase px-2.5 py-1">
              {discountPct}% OFF
            </span>
          )}
          {product.isNewArrival && discountPct === 0 && (
            <span className="bg-[#FAF8F5]/90 backdrop-blur-sm text-[#2C221E] text-[10px] tracking-[0.14em] uppercase px-2.5 py-1">
              New
            </span>
          )}
        </div>

        {/* Floating Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 p-2 bg-[#FAF8F5]/90 backdrop-blur-sm text-[#2C221E] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? 'fill-[#B89758] text-[#B89758]' : 'text-[#2C221E]'
            }`}
            strokeWidth={1.6}
          />
        </button>

        {/* Quick View Slide-up */}
        {onQuickView && (
          <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="w-full bg-[#FAF8F5]/95 backdrop-blur-sm hover:bg-[#2C221E] text-[#2C221E] hover:text-[#FAF8F5] py-2.5 text-[11px] uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors border border-[#E5DDD3] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> Quick View
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="pt-3.5 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#6E625B]">
            {product.category?.name || product.categorySlug?.replace('-', ' ')}
          </span>
          {product.reviewCount > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] text-[#6E625B]">
              <Star className="w-3 h-3 fill-[#B89758] text-[#B89758]" />
              {product.averageRating?.toFixed(1)} ({product.reviewCount})
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.slug || product._id}`}
          className="font-serif text-lg text-[#2C221E] hover:text-[#B89758] transition-colors leading-snug line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-baseline gap-2.5">
          <span className="text-sm font-medium text-[#2C221E]">
            {formatINR(effectivePrice)}
          </span>
          {discountPct > 0 && (
            <span className="text-xs text-[#6E625B] line-through">
              {formatINR(product.price)}
            </span>
          )}
        </div>

        {/* Subtle available size indicators */}
        {product.sizes?.length > 0 && (
          <div className="flex items-center gap-1.5 mt-1">
            {product.sizes.slice(0, 6).map((sz) => (
              <span
                key={sz}
                className="text-[10px] text-[#6E625B] tracking-wider"
              >
                {sz}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

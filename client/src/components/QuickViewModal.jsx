import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, MessageCircle, ShoppingBag, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useSite } from '../context/SiteContext';
import {
  formatINR,
  getDiscountPercentage,
  getEffectivePrice,
  buildProductWhatsAppUrl,
} from '../utils/formatters';

export default function QuickViewModal({ product, onClose }) {
  const { addToBag } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { settings } = useSite();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || 'M');
      setSelectedColor(product.colors?.[0]?.name || 'As Shown');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const wishlisted = isWishlisted(product._id);
  const discountPct = getDiscountPercentage(product.price, product.discountPrice);
  const effectivePrice = getEffectivePrice(product);
  const whatsappUrl = buildProductWhatsAppUrl(product, {
    selectedSize,
    selectedColor,
    whatsappNumber: settings?.whatsappNumber,
  });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#2C221E]/55 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-[#FAF8F5] border border-[#E5DDD3] w-full max-w-3xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2"
        >
          <button
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 p-2 bg-[#FAF8F5]/90 text-[#2C221E] hover:text-[#B89758] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Image */}
          <div className="aspect-[3/4] bg-[#F2ECE4]">
            <img
              src={product.images?.[0]?.url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6E625B]">
                {product.category?.name || product.categorySlug}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#2C221E] mt-1.5 leading-tight">
                {product.name}
              </h3>

              <div className="flex items-center gap-3 mt-3">
                <span className="text-lg font-medium text-[#2C221E]">
                  {formatINR(effectivePrice)}
                </span>
                {discountPct > 0 && (
                  <>
                    <span className="text-sm text-[#6E625B] line-through">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.12em] bg-[#B89758] text-white px-2 py-0.5">
                      {discountPct}% OFF
                    </span>
                  </>
                )}
              </div>

              {product.reviewCount > 0 && (
                <div className="flex items-center gap-1.5 mt-2 text-xs text-[#6E625B]">
                  <Star className="w-3.5 h-3.5 fill-[#B89758] text-[#B89758]" />
                  <span>
                    {product.averageRating?.toFixed(1)} ({product.reviewCount} reviews)
                  </span>
                </div>
              )}

              <p className="text-xs sm:text-sm text-[#6E625B] leading-relaxed mt-4 line-clamp-3">
                {product.description}
              </p>

              {/* Colors */}
              {product.colors?.length > 0 && (
                <div className="mt-5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-2">
                    Color: <span className="text-[#2C221E]">{selectedColor}</span>
                  </p>
                  <div className="flex items-center gap-2.5">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        title={c.name}
                        className={`w-6 h-6 rounded-full border transition-all cursor-pointer ${
                          selectedColor === c.name
                            ? 'ring-2 ring-[#2C221E] ring-offset-2 ring-offset-[#FAF8F5]'
                            : 'border-[#E5DDD3]'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes?.length > 0 && (
                <div className="mt-5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-2">
                    Select Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`min-w-[40px] px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                          selectedSize === sz
                            ? 'bg-[#2C221E] text-[#FAF8F5] border-[#2C221E]'
                            : 'border-[#E5DDD3] text-[#2C221E] hover:border-[#2C221E]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-7 space-y-2.5">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addToBag(product, { size: selectedSize, color: selectedColor, quantity });
                    onClose();
                  }}
                  className="flex-1 bg-[#2C221E] hover:bg-[#3d302b] text-[#FAF8F5] py-3 text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className="px-4 border border-[#E5DDD3] hover:border-[#2C221E] flex items-center justify-center cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      wishlisted ? 'fill-[#B89758] text-[#B89758]' : 'text-[#2C221E]'
                    }`}
                  />
                </button>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full border border-[#B89758] text-[#2C221E] hover:bg-[#B89758] hover:text-white py-2.5 text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Enquire on WhatsApp
              </a>

              <Link
                to={`/product/${product.slug || product._id}`}
                onClick={onClose}
                className="block text-center text-[11px] uppercase tracking-[0.18em] text-[#6E625B] hover:text-[#2C221E] pt-2 underline underline-offset-4"
              >
                View Full Piece Details
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useSite } from '../context/SiteContext';
import { formatINR, getEffectivePrice, buildBagWhatsAppUrl } from '../utils/formatters';

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    removeFromBag,
    updateQuantity,
    updateItemVariant,
    itemCount,
    subtotal,
  } = useCart();
  const { settings } = useSite();

  const whatsappUrl = buildBagWhatsAppUrl(items, settings?.whatsappNumber);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDrawer}
          className="fixed inset-0 z-50 bg-[#2C221E]/50 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E5DDD3] shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E5DDD3] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl text-[#2C221E]">Your Curated Bag</h2>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6E625B]">
                  {itemCount} {itemCount === 1 ? 'Piece' : 'Pieces'} Selected
                </p>
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Close bag"
                className="p-2 text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-10 h-10 text-[#B89758] mb-4" strokeWidth={1.3} />
                  <p className="font-serif text-2xl text-[#2C221E] mb-2">Your bag is empty</p>
                  <p className="text-xs text-[#6E625B] max-w-xs mb-6 leading-relaxed">
                    Explore our curated ethnic, western, and heirloom collections to shortlist pieces for your wardrobe.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="bg-[#2C221E] text-[#FAF8F5] px-7 py-3 text-xs uppercase tracking-[0.18em] hover:bg-[#3d302b] transition-colors"
                  >
                    Explore Collections
                  </Link>
                </div>
              ) : (
                items.map((item, idx) => {
                  const unitPrice = getEffectivePrice(item);
                  return (
                    <div
                      key={`${item._id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                      className="flex gap-4 pb-5 border-b border-[#E5DDD3]"
                    >
                      <Link
                        to={`/product/${item.slug || item._id}`}
                        onClick={closeDrawer}
                        className="w-20 h-28 bg-[#F2ECE4] shrink-0 overflow-hidden"
                      >
                        <img
                          src={item.images?.[0]?.url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug || item._id}`}
                              onClick={closeDrawer}
                              className="font-serif text-base text-[#2C221E] hover:text-[#B89758] leading-snug line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <button
                              onClick={() => removeFromBag(idx)}
                              aria-label="Remove item"
                              className="text-[#6E625B] hover:text-[#2C221E] p-0.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <p className="text-xs font-medium text-[#2C221E] mt-1">
                            {formatINR(unitPrice * item.quantity)}
                          </p>

                          {/* Inline Size & Color Selectors */}
                          <div className="flex flex-wrap items-center gap-2 mt-2.5">
                            {item.sizes?.length > 0 && (
                              <select
                                value={item.selectedSize}
                                onChange={(e) =>
                                  updateItemVariant(idx, { selectedSize: e.target.value })
                                }
                                aria-label="Change size"
                                className="text-[11px] bg-[#F2ECE4] border border-[#E5DDD3] px-2 py-1 text-[#2C221E] focus:outline-none"
                              >
                                {item.sizes.map((sz) => (
                                  <option key={sz} value={sz}>
                                    Size: {sz}
                                  </option>
                                ))}
                              </select>
                            )}

                            {item.colors?.length > 0 && (
                              <select
                                value={item.selectedColor}
                                onChange={(e) =>
                                  updateItemVariant(idx, { selectedColor: e.target.value })
                                }
                                aria-label="Change color"
                                className="text-[11px] bg-[#F2ECE4] border border-[#E5DDD3] px-2 py-1 text-[#2C221E] focus:outline-none"
                              >
                                {item.colors.map((c) => (
                                  <option key={c.name} value={c.name}>
                                    {c.name}
                                  </option>
                                ))}
                              </select>
                            )}
                          </div>
                        </div>

                        {/* Quantity Stepper */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#E5DDD3]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(idx, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-2 py-1 text-[#2C221E] hover:bg-[#F2ECE4] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(idx, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-2 py-1 text-[#2C221E] hover:bg-[#F2ECE4] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 bg-[#F2ECE4] border-t border-[#E5DDD3] space-y-4">
                <div className="bg-[#FAF8F5] border border-[#E5DDD3] p-3.5 text-center">
                  <p className="font-serif italic text-sm text-[#2C221E]">
                    &ldquo;Your selected styles are waiting for you. Contact us to place an order.&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.16em] text-xs text-[#6E625B]">
                    Estimated Total
                  </span>
                  <span className="font-serif text-2xl text-[#2C221E]">
                    {formatINR(subtotal)}
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-[#2C221E] hover:bg-[#3d302b] text-[#FAF8F5] py-3.5 text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#B89758]" />
                  Contact on WhatsApp
                </a>

                <div className="flex items-center justify-between pt-1">
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="text-[11px] uppercase tracking-[0.16em] text-[#2C221E] hover:text-[#B89758] underline underline-offset-4"
                  >
                    View Full Bag
                  </Link>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
                  >
                    Continue Browsing <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, MessageCircle, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useSite } from '../context/SiteContext';
import { formatINR, getEffectivePrice, buildBagWhatsAppUrl } from '../utils/formatters';

export default function CartPage() {
  const {
    items,
    removeFromBag,
    updateQuantity,
    updateItemVariant,
    subtotal,
    itemCount,
    clearBag,
  } = useCart();
  const { settings } = useSite();

  const whatsappUrl = buildBagWhatsAppUrl(items, settings?.whatsappNumber);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="border-b border-[#E5DDD3] pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89758] mb-2">
            Showcase Selection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C221E]">
            Your Curated Bag ({itemCount})
          </h1>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#6E625B] hover:text-[#2C221E]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Continue Browsing
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="border border-[#E5DDD3] bg-[#F2ECE4]/50 p-16 text-center">
          <ShoppingBag className="w-10 h-10 text-[#B89758] mx-auto mb-4" strokeWidth={1.3} />
          <h2 className="font-serif text-3xl text-[#2C221E] mb-2">Your bag is currently empty</h2>
          <p className="text-xs text-[#6E625B] max-w-md mx-auto mb-8">
            Browse our collections to shortlist pieces you love, then enquire directly with our stylists on WhatsApp.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-[#2C221E] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em]"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-6">
            {items.map((item, idx) => {
              const unitPrice = getEffectivePrice(item);
              return (
                <div
                  key={`${item._id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                  className="flex flex-col sm:flex-row gap-5 pb-6 border-b border-[#E5DDD3]"
                >
                  <Link
                    to={`/product/${item.slug || item._id}`}
                    className="w-28 h-36 bg-[#F2ECE4] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.images?.[0]?.url}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#6E625B]">
                          {item.categoryName}
                        </p>
                        <Link
                          to={`/product/${item.slug || item._id}`}
                          className="font-serif text-xl text-[#2C221E] hover:text-[#B89758]"
                        >
                          {item.name}
                        </Link>
                      </div>
                      <p className="font-medium text-sm text-[#2C221E]">
                        {formatINR(unitPrice * item.quantity)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-4">
                      {item.sizes?.length > 0 && (
                        <select
                          value={item.selectedSize}
                          onChange={(e) =>
                            updateItemVariant(idx, { selectedSize: e.target.value })
                          }
                          className="text-xs bg-[#F2ECE4] border border-[#E5DDD3] px-3 py-1.5 text-[#2C221E]"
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
                          className="text-xs bg-[#F2ECE4] border border-[#E5DDD3] px-3 py-1.5 text-[#2C221E]"
                        >
                          {item.colors.map((c) => (
                            <option key={c.name} value={c.name}>
                              Color: {c.name}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-[#E5DDD3]">
                        <button
                          onClick={() => updateQuantity(idx, item.quantity - 1)}
                          className="px-2.5 py-1.5 hover:bg-[#F2ECE4] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-4 text-xs font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(idx, item.quantity + 1)}
                          className="px-2.5 py-1.5 hover:bg-[#F2ECE4] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromBag(idx)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            <button
              onClick={clearBag}
              className="text-xs uppercase tracking-[0.16em] text-[#6E625B] hover:text-[#2C221E] underline underline-offset-4 cursor-pointer"
            >
              Clear Bag
            </button>
          </div>

          {/* Summary Panel */}
          <div className="lg:col-span-4">
            <div className="bg-[#F2ECE4] border border-[#E5DDD3] p-6 sm:p-8 space-y-6 sticky top-28">
              <h2 className="font-serif text-2xl text-[#2C221E] border-b border-[#E5DDD3] pb-4">
                Enquiry Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-[#6E625B]">
                  <span>Selected Pieces ({itemCount})</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between font-medium text-[#2C221E] pt-3 border-t border-[#E5DDD3]">
                  <span>Estimated Total</span>
                  <span className="font-serif text-2xl">{formatINR(subtotal)}</span>
                </div>
              </div>

              <div className="bg-[#FAF8F5] border border-[#E5DDD3] p-4 text-center">
                <p className="font-serif italic text-base text-[#2C221E]">
                  &ldquo;Your selected styles are waiting for you. Contact us to place an order.&rdquo;
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] py-4 text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Contact on WhatsApp
              </a>

              <p className="text-[11px] text-[#6E625B] text-center leading-relaxed">
                Our styling concierge will confirm fabric availability, bespoke sizing, and delivery timelines directly on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

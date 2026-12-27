import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  MessageCircle,
  Star,
  Ruler,
  ChevronDown,
  Plus,
  Minus,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useSite } from '../context/SiteContext';
import {
  formatINR,
  getDiscountPercentage,
  getEffectivePrice,
  buildProductWhatsAppUrl,
} from '../utils/formatters';
import SizeGuideModal from '../components/SizeGuideModal';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToBag } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { settings } = useSite();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [breakdown, setBreakdown] = useState({ 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });
  const [loading, setLoading] = useState(true);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('fabric');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Review form state
  const [revName, setRevName] = useState('');
  const [revEmail, setRevEmail] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    setLoading(true);
    setActiveImageIdx(0);
    window.scrollTo(0, 0);

    api
      .get(`/products/${id}`)
      .then(({ data }) => {
        const prod = data.product;
        setProduct(prod);
        setRelatedProducts(data.relatedProducts || []);
        setSelectedSize(prod.sizes?.[0] || 'M');
        setSelectedColor(prod.colors?.[0]?.name || 'As Shown');
        return api.get(`/reviews/${prod._id}`);
      })
      .then(({ data }) => {
        setReviews(data.reviews || []);
        setBreakdown(data.breakdown || { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });
      })
      .catch((err) => {
        console.error(err);
        setProduct(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!product) return;
    setSubmittingReview(true);
    try {
      const { data } = await api.post(`/reviews/${product._id}`, {
        name: revName,
        email: revEmail,
        rating: revRating,
        comment: revComment,
      });
      setReviews((prev) => [data.review, ...prev]);
      setBreakdown((prev) => ({
        ...prev,
        [revRating]: (prev[revRating] || 0) + 1,
      }));
      setProduct((prev) => ({
        ...prev,
        averageRating: data.averageRating,
        reviewCount: data.reviewCount,
      }));
      setRevName('');
      setRevEmail('');
      setRevRating(5);
      setRevComment('');
      toast.success('Thank you for sharing your review.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to submit review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-pulse grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="aspect-[3/4] bg-[#F2ECE4]" />
        <div className="space-y-4 py-6">
          <div className="h-4 bg-[#E5DDD3] w-1/4" />
          <div className="h-10 bg-[#E5DDD3] w-3/4" />
          <div className="h-6 bg-[#E5DDD3] w-1/3" />
          <div className="h-24 bg-[#E5DDD3] w-full" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#2C221E] mb-3">Piece Not Found</h1>
        <p className="text-sm text-[#6E625B] mb-8">
          This creation may have been archived from our seasonal showcase.
        </p>
        <Link
          to="/shop"
          className="bg-[#2C221E] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const images = product.images?.length
    ? product.images
    : [{ url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85' }];
  const wishlisted = isWishlisted(product._id);
  const discountPct = getDiscountPercentage(product.price, product.discountPrice);
  const effectivePrice = getEffectivePrice(product);
  const whatsappUrl = buildProductWhatsAppUrl(product, {
    selectedSize,
    selectedColor,
    whatsappNumber: settings?.whatsappNumber,
  });

  const accordions = [
    { key: 'fabric', title: 'Fabric & Product Details', content: product.fabricDetails },
    { key: 'care', title: 'Wash & Care Instructions', content: product.careInstructions },
    { key: 'sizing', title: 'Sizing & Fit Notes', content: product.sizingNotes },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Breadcrumb */}
      <nav className="text-[11px] uppercase tracking-[0.18em] text-[#6E625B] mb-8 flex items-center gap-2">
        <Link to="/" className="hover:text-[#2C221E]">Home</Link>
        <span>/</span>
        <Link to={`/collections/${product.categorySlug}`} className="hover:text-[#2C221E]">
          {product.category?.name || product.categorySlug}
        </Link>
        <span>/</span>
        <span className="text-[#2C221E] truncate">{product.name}</span>
      </nav>

      {/* Product Top Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {images.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-20 shrink-0">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImageIdx(i)}
                  className={`aspect-[3/4] w-16 sm:w-full overflow-hidden border transition-all cursor-pointer ${
                    activeImageIdx === i ? 'border-[#2C221E]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="flex-1 aspect-[3/4] bg-[#F2ECE4] overflow-hidden group relative">
            <img
              src={images[activeImageIdx]?.url}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        </div>

        {/* Info Panel */}
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89758] mb-2">
            {product.category?.name}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#2C221E] leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-3 mt-4">
            <span className="text-xl font-medium text-[#2C221E]">
              {formatINR(effectivePrice)}
            </span>
            {discountPct > 0 && (
              <>
                <span className="text-sm text-[#6E625B] line-through">
                  {formatINR(product.price)}
                </span>
                <span className="bg-[#B89758] text-white text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5">
                  {discountPct}% OFF
                </span>
              </>
            )}
          </div>

          <p className="text-[11px] text-[#6E625B] mt-1">Inclusive of all taxes • Made to order &amp; atelier ready</p>

          {product.reviewCount > 0 && (
            <a href="#reviews" className="inline-flex items-center gap-2 mt-4 text-xs text-[#2C221E]">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.round(product.averageRating)
                        ? 'fill-[#B89758] text-[#B89758]'
                        : 'text-[#E5DDD3]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[#6E625B] underline underline-offset-4">
                {product.averageRating?.toFixed(1)} ({product.reviewCount}{' '}
                {product.reviewCount === 1 ? 'review' : 'reviews'})
              </span>
            </a>
          )}

          <p className="text-sm text-[#6E625B] leading-relaxed mt-6">{product.description}</p>

          {/* Colors */}
          {product.colors?.length > 0 && (
            <div className="mt-7">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6E625B] mb-2.5">
                Shade: <span className="text-[#2C221E] font-medium">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    className={`w-7 h-7 rounded-full border transition-all cursor-pointer ${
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
            <div className="mt-7">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6E625B]">
                  Select Size: <span className="text-[#2C221E] font-medium">{selectedSize}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#2C221E] hover:text-[#B89758] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[46px] px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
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

          {/* Quantity & Actions */}
          <div className="mt-8 space-y-3">
            <div className="flex gap-3">
              <div className="inline-flex items-center border border-[#E5DDD3]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-3 text-[#2C221E] hover:bg-[#F2ECE4] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-3 text-[#2C221E] hover:bg-[#F2ECE4] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToBag(product, { size: selectedSize, color: selectedColor, quantity })
                }
                className="flex-1 bg-[#2C221E] hover:bg-[#3d302b] text-[#FAF8F5] py-3.5 text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Add to Wishlist"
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
              className="w-full border border-[#B89758] bg-[#FAF8F5] hover:bg-[#B89758] text-[#2C221E] hover:text-white py-3.5 text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Enquire About This Piece on WhatsApp
            </a>
          </div>

          {/* Accordions */}
          <div className="mt-10 border-t border-[#E5DDD3]">
            {accordions.map((acc) => {
              const isOpen = openAccordion === acc.key;
              return (
                <div key={acc.key} className="border-b border-[#E5DDD3]">
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? '' : acc.key)}
                    className="w-full py-4 flex items-center justify-between text-left text-xs uppercase tracking-[0.18em] text-[#2C221E] cursor-pointer"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-xs sm:text-sm text-[#6E625B] leading-relaxed">
                      {acc.content}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section id="reviews" className="mt-20 pt-16 border-t border-[#E5DDD3]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Rating Breakdown + Form */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89758] mb-2">
                Client Impressions
              </p>
              <h2 className="font-serif text-3xl text-[#2C221E]">
                Reviews ({product.reviewCount || 0})
              </h2>
              <div className="flex items-center gap-3 mt-3">
                <span className="font-serif text-4xl text-[#2C221E]">
                  {product.averageRating ? product.averageRating.toFixed(1) : '0.0'}
                </span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(product.averageRating || 0)
                          ? 'fill-[#B89758] text-[#B89758]'
                          : 'text-[#E5DDD3]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Breakdown Bars */}
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = breakdown[star] || 0;
                const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
                return (
                  <div key={star} className="flex items-center gap-3 text-xs">
                    <span className="w-8 text-[#6E625B]">{star} ★</span>
                    <div className="flex-1 h-1.5 bg-[#E5DDD3] overflow-hidden">
                      <div className="h-full bg-[#B89758]" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="w-6 text-right text-[#6E625B]">{count}</span>
                  </div>
                );
              })}
            </div>

            {/* Review Submission Form */}
            <form
              onSubmit={handleReviewSubmit}
              className="bg-[#F2ECE4]/60 border border-[#E5DDD3] p-6 space-y-4"
            >
              <h3 className="font-serif text-2xl text-[#2C221E]">Share Your Review</h3>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-2">
                  Rating
                </label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRevRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= revRating
                            ? 'fill-[#B89758] text-[#B89758]'
                            : 'text-[#D5CBBF]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Your Name"
                  className="bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#2C221E]"
                />
                <input
                  type="email"
                  required
                  value={revEmail}
                  onChange={(e) => setRevEmail(e.target.value)}
                  placeholder="Email Address"
                  className="bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#2C221E]"
                />
              </div>

              <textarea
                required
                rows={3}
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Write about the fabric, fit, and craftsmanship..."
                className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#2C221E]"
              />

              <button
                type="submit"
                disabled={submittingReview}
                className="bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] px-6 py-3 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer disabled:opacity-60"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>

          {/* Review List */}
          <div className="lg:col-span-7 space-y-6">
            {reviews.length === 0 ? (
              <div className="border border-[#E5DDD3] p-8 text-center text-sm text-[#6E625B]">
                No client reviews yet. Be the first to share your experience with this piece.
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev._id} className="border-b border-[#E5DDD3] pb-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-serif text-lg text-[#2C221E]">{rev.name}</p>
                    <span className="text-[11px] text-[#6E625B]">
                      {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex gap-0.5 mb-2.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating ? 'fill-[#B89758] text-[#B89758]' : 'text-[#E5DDD3]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#6E625B] leading-relaxed">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-16 border-t border-[#E5DDD3]">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B89758] mb-2">
            Pair With
          </p>
          <h2 className="font-serif text-3xl text-[#2C221E] mb-8">You May Also Admire</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item._id}
                product={item}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </section>
      )}

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

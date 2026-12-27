import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useSite } from '../context/SiteContext';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import QuickViewModal from '../components/QuickViewModal';

const TESTIMONIALS = [
  {
    quote:
      'The Chanderi silk drape feels weightless yet regal. Wearing VEDARA to my sister’s mehendi felt like wearing a quiet heirloom.',
    author: 'Ananya Sharma',
    city: 'New Delhi',
    rating: 5,
  },
  {
    quote:
      'Finally an Indian fashion house that understands restraint. The tailoring on my linen blazer dress rivals Savile Row.',
    author: 'Tara Singhania',
    city: 'Mumbai',
    rating: 5,
  },
  {
    quote:
      'Their WhatsApp styling concierge helped me customize the blouse and saree length effortlessly. Pure luxury from start to finish.',
    author: 'Kavita Deshmukh',
    city: 'Bengaluru',
    rating: 5,
  },
];

const LOOKBOOK_IMAGES = [
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80',
];

export default function Home() {
  const { categories, settings } = useSite();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('trending');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    api
      .get('/products', { params: { limit: 50 } })
      .then(({ data }) => setProducts(data.products || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const trendingList = products.filter((p) => p.isTrending).slice(0, 4);
  const newArrivalsList = products.filter((p) => p.isNewArrival).slice(0, 4);
  const bestsellersList = products.filter((p) => p.isBestseller).slice(0, 4);

  const curatedMap = {
    trending: trendingList.length ? trendingList : products.slice(0, 4),
    new: newArrivalsList.length ? newArrivalsList : products.slice(0, 4),
    bestsellers: bestsellersList.length ? bestsellersList : products.slice(0, 4),
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribing(true);
    try {
      const { data } = await api.post('/newsletter', { email: newsletterEmail });
      toast.success(data.message);
      setNewsletterEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to subscribe right now.');
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <div>
      {/* 1. Full-Viewport Editorial Hero */}
      <section className="relative min-h-[88vh] -mt-16 sm:-mt-20 flex items-end sm:items-center overflow-hidden bg-[#2C221E]">
        <img
          src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1800&q=85"
          alt="VEDARA Luxury Indian Contemporary Fashion"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/85 via-[#2C221E]/35 to-[#2C221E]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-2xl text-[#FAF8F5]"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#B89758] mb-4">
              VEDA — House of Couture • Ratsar, Ballia
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight mb-6">
              Discover Your Style, Define Your Elegance.
            </h1>
            <p className="text-sm sm:text-base text-[#FAF8F5]/85 font-light leading-relaxed max-w-lg mb-8">
              Suits, Sarees, Fabrics (Than / Cloth), Bespoke Tailoring &amp; Stitching, and Bridal Lehenga &amp; Designer Wear—crafted with timeless Indian poise.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/shop"
                className="bg-[#FAF8F5] text-[#2C221E] hover:bg-[#B89758] hover:text-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300"
              >
                Shop Now
              </Link>
              <a
                href="#collections"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#FAF8F5] hover:text-[#B89758] transition-colors border-b border-[#FAF8F5]/40 pb-1"
              >
                Explore Collections <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Boutique Specialties Strip */}
      <section className="bg-[#F2ECE4] border-b border-[#E5DDD3] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
            {[
              { title: 'Suits', sub: 'Designer & Unstitched', slug: 'suits' },
              { title: 'Sarees', sub: 'Silk & Handloom', slug: 'sarees' },
              { title: 'Fabrics', sub: 'Than / Cloth', slug: 'fabrics' },
              { title: 'Tailoring', sub: 'Bespoke Stitching', slug: 'tailoring' },
              { title: 'Lehenga & Designer Wear', sub: 'Bridal & Festive', slug: 'lehenga-designer-wear' },
            ].map((item) => (
              <Link
                key={item.title}
                to={`/collections/${item.slug}`}
                className="py-2 px-3 hover:bg-[#FAF8F5] transition-colors border border-transparent hover:border-[#E5DDD3]"
              >
                <p className="font-serif text-base sm:text-lg text-[#2C221E] tracking-wide">
                  {item.title}
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#6E625B] mt-0.5">
                  {item.sub}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Collections Grid */}
      <section id="collections" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-2">
              Curated Worlds
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#2C221E]">
              The Signature Collections
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#2C221E] hover:text-[#B89758] transition-colors"
          >
            View All Pieces <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Link
                to={`/collections/${cat.slug}`}
                className="group block relative aspect-[3/4] overflow-hidden bg-[#F2ECE4]"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/80 via-[#2C221E]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF8F5]">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#B89758] mb-1">
                    0{idx + 1}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl mb-1.5">{cat.name}</h3>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#FAF8F5]/85 group-hover:text-[#B89758] transition-colors">
                    Explore <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Curated Carousels: Trending Now, New Arrivals, Bestsellers */}
      <section className="bg-[#F2ECE4]/60 py-20 sm:py-24 border-y border-[#E5DDD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-2">
                Atelier Edit
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#2C221E]">
                Curated For This Season
              </h2>
            </div>

            <div className="flex items-center gap-6 border-b border-[#E5DDD3]">
              {[
                { key: 'trending', label: 'Trending Now' },
                { key: 'new', label: 'New Arrivals' },
                { key: 'bestsellers', label: 'Bestsellers' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`pb-3 text-xs uppercase tracking-[0.18em] transition-colors relative cursor-pointer ${
                    activeTab === tab.key
                      ? 'text-[#2C221E] font-medium after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[#B89758]'
                      : 'text-[#6E625B] hover:text-[#2C221E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : curatedMap[activeTab].map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/shop"
              className="inline-block border border-[#2C221E] text-[#2C221E] hover:bg-[#2C221E] hover:text-[#FAF8F5] px-9 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Browse Full Catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Brand Philosophy Split Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-[4/5] bg-[#F2ECE4] overflow-hidden">
              <img
                src={
                  settings?.aboutImage ||
                  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85'
                }
                alt="VEDARA Craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#FAF8F5] border border-[#E5DDD3] p-6 max-w-xs">
              <p className="font-serif italic text-lg text-[#2C221E]">
                &ldquo;Quiet luxury woven by master karigars across Chanderi &amp; Varanasi.&rdquo;
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-3">
              The House of VEDA
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#2C221E] leading-tight mb-6">
              {settings?.aboutHeading || 'Tradition in Every Thread.'}
            </h2>
            <p className="text-sm sm:text-base text-[#6E625B] leading-relaxed mb-6">
              {settings?.aboutSubheading ||
                'A quiet-luxury Indian fashion house born from heirloom looms and modern tailoring.'}
            </p>
            <p className="text-sm text-[#6E625B] leading-relaxed mb-8">
              {settings?.aboutStory?.[0] ||
                'Every VEDARA silhouette honours slow craftsmanship—pairing handwoven natural silks, organic mulmul, and architectural cuts designed for the modern Indian woman.'}
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2.5 bg-[#2C221E] text-[#FAF8F5] hover:bg-[#B89758] px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Read Our Story <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. Customer Testimonials */}
      <section className="bg-[#2C221E] text-[#FAF8F5] py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#B89758] mb-6">
            Client Notes
          </p>

          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: TESTIMONIALS[testimonialIdx].rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#B89758] text-[#B89758]" />
            ))}
          </div>

          <blockquote className="font-serif italic text-2xl sm:text-4xl leading-snug text-[#FAF8F5] mb-8 min-h-[110px] flex items-center justify-center">
            &ldquo;{TESTIMONIALS[testimonialIdx].quote}&rdquo;
          </blockquote>

          <p className="text-xs uppercase tracking-[0.2em] text-[#B89758]">
            {TESTIMONIALS[testimonialIdx].author} — {TESTIMONIALS[testimonialIdx].city}
          </p>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() =>
                setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonial"
              className="p-2.5 border border-[#FAF8F5]/20 hover:border-[#B89758] text-[#FAF8F5] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="p-2.5 border border-[#FAF8F5]/20 hover:border-[#B89758] text-[#FAF8F5] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Instagram Lookbook Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-2">
              Lookbook
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2C221E]">
              In The Atelier {settings?.instagramHandle || '@veda.couture'}
            </h2>
          </div>
          <a
            href={settings?.instagramUrl || 'https://instagram.com'}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#2C221E] hover:text-[#B89758] transition-colors"
          >
            <Camera className="w-4 h-4" /> Follow on Instagram
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {LOOKBOOK_IMAGES.map((src, i) => (
            <a
              key={i}
              href={settings?.instagramUrl || 'https://instagram.com'}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden bg-[#F2ECE4]"
            >
              <img
                src={src}
                alt={`VEDARA Lookbook ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#2C221E]/0 group-hover:bg-[#2C221E]/25 transition-colors flex items-center justify-center">
                <Camera className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <section className="bg-[#F2ECE4] border-t border-[#E5DDD3] py-16 sm:py-20">
        <div className="max-w-xl mx-auto px-4 text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-2">
            Private Notes
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C221E] mb-3">
            Receive Seasonal Lookbooks
          </h2>
          <p className="text-xs sm:text-sm text-[#6E625B] mb-8">
            Be the first to preview festive trunk shows, limited-loom sarees, and atelier appointments.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-3.5 text-xs text-[#2C221E] placeholder-[#6E625B]/70 focus:outline-none focus:border-[#2C221E]"
            />
            <button
              type="submit"
              disabled={subscribing}
              className="bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer disabled:opacity-60"
            >
              {subscribing ? 'Joining...' : 'Subscribe'}
            </button>
          </form>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

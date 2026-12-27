import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import api from '../services/api';
import { formatINR, getEffectivePrice } from '../utils/formatters';

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults([]);
      return;
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/products', {
          params: { search: query.trim(), limit: 6 },
        });
        setResults(data.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 280);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onClose();
    navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#2C221E]/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] border-b border-[#E5DDD3] px-4 sm:px-8 py-8"
          >
            <div className="max-w-4xl mx-auto">
              <form onSubmit={handleSubmit} className="relative flex items-center border-b border-[#2C221E] pb-3">
                <Search className="w-5 h-5 text-[#6E625B] mr-3 shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search silk sarees, kurta sets, linen blazers..."
                  className="w-full bg-transparent text-base sm:text-lg text-[#2C221E] placeholder-[#6E625B]/70 focus:outline-none font-serif tracking-wide"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="p-1 text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {loading && (
                <p className="text-xs uppercase tracking-[0.15em] text-[#6E625B] mt-6">
                  Searching atelier archive...
                </p>
              )}

              {!loading && query.trim() && results.length === 0 && (
                <p className="text-sm text-[#6E625B] mt-6">
                  No pieces found matching &ldquo;{query}&rdquo;. Try searching &ldquo;silk&rdquo;, &ldquo;kurta&rdquo;, or &ldquo;saree&rdquo;.
                </p>
              )}

              {results.length > 0 && (
                <div className="mt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {results.map((item) => (
                      <Link
                        key={item._id}
                        to={`/product/${item.slug || item._id}`}
                        onClick={onClose}
                        className="flex items-center gap-3.5 p-2 hover:bg-[#F2ECE4] transition-colors group"
                      >
                        <img
                          src={item.images?.[0]?.url}
                          alt={item.name}
                          className="w-16 h-20 object-cover bg-[#F2ECE4]"
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.15em] text-[#6E625B]">
                            {item.category?.name}
                          </p>
                          <p className="font-serif text-base text-[#2C221E] group-hover:text-[#B89758] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#2C221E] font-medium mt-0.5">
                            {formatINR(getEffectivePrice(item))}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E5DDD3] flex justify-end">
                    <button
                      onClick={handleSubmit}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#2C221E] hover:text-[#B89758] cursor-pointer"
                    >
                      View all results <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

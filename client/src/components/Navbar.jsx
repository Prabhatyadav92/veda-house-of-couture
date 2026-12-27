import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useSite } from '../context/SiteContext';
import SearchOverlay from './SearchOverlay';

export default function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const { wishlistCount } = useWishlist();
  const { categories } = useSite();
  const location = useLocation();

  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCollectionsOpen(false);
  }, [location.pathname, location.search]);

  const transparentMode = isHome && !scrolled && !mobileOpen;

  const navLinkClass = ({ isActive }) =>
    `relative py-1 text-xs uppercase tracking-[0.18em] transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#B89758] after:transition-all after:duration-300 ${
      isActive ? 'after:w-full text-[#B89758]' : 'after:w-0 hover:after:w-full'
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          transparentMode
            ? 'bg-gradient-to-b from-[#2C221E]/60 to-transparent text-[#FAF8F5] border-b border-transparent'
            : 'bg-[#FAF8F5]/95 backdrop-blur-md text-[#2C221E] border-b border-[#E5DDD3]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Left: Mobile Menu + Desktop Nav */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="lg:hidden p-1.5 -ml-1.5 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <nav className="hidden lg:flex items-center gap-7">
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/shop" className={navLinkClass}>
                Shop
              </NavLink>

              <div
                className="relative"
                onMouseEnter={() => setCollectionsOpen(true)}
                onMouseLeave={() => setCollectionsOpen(false)}
              >
                <button
                  onClick={() => setCollectionsOpen((v) => !v)}
                  className="flex items-center gap-1 py-1 text-xs uppercase tracking-[0.18em] hover:text-[#B89758] transition-colors cursor-pointer"
                >
                  Collections <ChevronDown className="w-3.5 h-3.5" />
                </button>

                <AnimatePresence>
                  {collectionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full pt-3 w-56"
                    >
                      <div className="bg-[#FFFFFF] text-[#2C221E] border border-[#E5DDD3] shadow-lg py-2">
                        <Link
                          to="/shop"
                          className="block px-5 py-2.5 text-xs uppercase tracking-[0.14em] hover:bg-[#F2ECE4] hover:text-[#B89758] transition-colors"
                        >
                          All Collections
                        </Link>
                        {categories.map((cat) => (
                          <Link
                            key={cat._id}
                            to={`/collections/${cat.slug}`}
                            className="block px-5 py-2.5 text-xs uppercase tracking-[0.14em] hover:bg-[#F2ECE4] hover:text-[#B89758] transition-colors"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink to="/about" className={navLinkClass}>
                About Us
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </nav>
          </div>

          {/* Center: Wordmark */}
          <Link
            to="/"
            className="flex flex-col items-center leading-none"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.34em] font-medium uppercase pl-[0.34em]">
              VEDA
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.28em] uppercase text-[#B89758] mt-1">
              House of Couture
            </span>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search pieces"
              className="p-1.5 hover:text-[#B89758] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-1.5 hover:text-[#B89758] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#B89758] text-white text-[10px] font-medium flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={openDrawer}
              aria-label="Open shopping bag"
              className="relative p-1.5 hover:text-[#B89758] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#2C221E] text-[#FAF8F5] text-[10px] font-medium flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-[#FAF8F5] text-[#2C221E] border-t border-[#E5DDD3]"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                <Link to="/" className="text-xs uppercase tracking-[0.18em] py-1">
                  Home
                </Link>
                <Link to="/shop" className="text-xs uppercase tracking-[0.18em] py-1">
                  Shop All
                </Link>
                <div className="border-t border-[#E5DDD3] pt-3">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E625B] mb-2">
                    Collections
                  </p>
                  <div className="flex flex-col gap-2.5 pl-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat._id}
                        to={`/collections/${cat.slug}`}
                        className="text-sm font-serif tracking-wide text-[#2C221E] hover:text-[#B89758]"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="border-t border-[#E5DDD3] pt-3 flex flex-col gap-3">
                  <Link to="/about" className="text-xs uppercase tracking-[0.18em] py-1">
                    About Us
                  </Link>
                  <Link to="/contact" className="text-xs uppercase tracking-[0.18em] py-1">
                    Contact
                  </Link>
                  <Link to="/wishlist" className="text-xs uppercase tracking-[0.18em] py-1">
                    Wishlist ({wishlistCount})
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Clock, Phone, Mail, Camera } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Footer() {
  const { settings, categories } = useSite();
  const whatsappClean = String(settings?.whatsappNumber || '919820011223').replace(/[^0-9]/g, '');

  return (
    <footer className="bg-[#2C221E] text-[#FAF8F5] pt-16 pb-10 border-t border-[#E5DDD3]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-[#FAF8F5]/15">
          {/* Brand */}
          <div>
            <Link to="/" className="font-serif text-3xl tracking-[0.34em] uppercase block mb-1">
              VEDA
            </Link>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#B89758] mb-3">
              House of Couture • Ratsar, Ballia
            </p>
            <p className="font-serif italic text-[#FAF8F5]/90 text-base mb-3">
              &ldquo;Tradition in Every Thread.&rdquo;
            </p>
            <p className="text-xs leading-relaxed text-[#FAF8F5]/75 max-w-xs">
              Suits, Sarees, Fabrics (Than / Cloth), Bespoke Tailoring &amp; Stitching, and Lehenga &amp; Designer Wear.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href={`https://wa.me/${whatsappClean}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Concierge"
                className="p-2 border border-[#FAF8F5]/20 hover:border-[#B89758] hover:text-[#B89758] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={settings?.instagramUrl || 'https://instagram.com'}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2 border border-[#FAF8F5]/20 hover:border-[#B89758] hover:text-[#B89758] transition-colors"
              >
                <Camera className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B89758] mb-5 font-sans font-medium">
              Atelier
            </h4>
            <ul className="space-y-3 text-xs text-[#FAF8F5]/80 tracking-wide">
              <li>
                <Link to="/shop" className="hover:text-[#B89758] transition-colors">
                  Shop All Pieces
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B89758] transition-colors">
                  Our Craft & Story
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#B89758] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#B89758] transition-colors">
                  Curated Bag
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#B89758] transition-colors">
                  Book a Styling Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B89758] mb-5 font-sans font-medium">
              Collections
            </h4>
            <ul className="space-y-3 text-xs text-[#FAF8F5]/80 tracking-wide">
              {categories.map((cat) => (
                <li key={cat._id}>
                  <Link
                    to={`/collections/${cat.slug}`}
                    className="hover:text-[#B89758] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Flagship Boutique */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B89758] mb-5 font-sans font-medium">
              Flagship Boutique
            </h4>
            <ul className="space-y-3.5 text-xs text-[#FAF8F5]/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B89758] shrink-0 mt-0.5" />
                <span>{settings?.boutiqueAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B89758] shrink-0 mt-0.5" />
                <span>{settings?.boutiqueHours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B89758] shrink-0" />
                <span>{settings?.contactPhone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B89758] shrink-0" />
                <span>{settings?.contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#FAF8F5]/55 tracking-wider">
          <p>&copy; {new Date().getFullYear()} VEDA — House of Couture, Ratsar, Ballia. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Showcase Catalogue • Enquiries via WhatsApp</span>
            <Link to="/admin" className="hover:text-[#B89758] transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

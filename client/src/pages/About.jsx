import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSite } from '../context/SiteContext';

export default function About() {
  const { settings } = useSite();

  return (
    <div>
      {/* Hero Header */}
      <section className="bg-[#F2ECE4] border-b border-[#E5DDD3] py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B89758] mb-3">
            VEDA — House of Couture • Ratsar, Ballia
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2C221E] leading-tight mb-5">
            {settings?.aboutHeading || 'Tradition in Every Thread.'}
          </h1>
          <p className="text-sm sm:text-base text-[#6E625B] max-w-2xl mx-auto leading-relaxed">
            {settings?.aboutSubheading ||
              'A quiet-luxury Indian fashion house born from heirloom looms and modern tailoring.'}
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 aspect-[4/5] bg-[#F2ECE4] overflow-hidden"
          >
            <img
              src={
                settings?.aboutImage ||
                'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85'
              }
              alt="VEDARA Craftsmanship"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="lg:col-span-6 space-y-6 lg:pt-6">
            {(settings?.aboutStory?.length
              ? settings.aboutStory
              : [
                  'Founded in Mumbai, VEDARA bridges centuries-old Indian textile artistry with effortless contemporary silhouettes.',
                ]
            ).map((para, idx) => (
              <p key={idx} className="text-sm sm:text-base text-[#6E625B] leading-relaxed">
                {para}
              </p>
            ))}

            {settings?.aboutCraftsmanshipQuote && (
              <blockquote className="border-l-2 border-[#B89758] pl-6 py-2 my-8 font-serif italic text-xl sm:text-2xl text-[#2C221E]">
                &ldquo;{settings.aboutCraftsmanshipQuote}&rdquo;
              </blockquote>
            )}

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="bg-[#2C221E] text-[#FAF8F5] hover:bg-[#B89758] px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors"
              >
                Explore Collections
              </Link>
              <Link
                to="/contact"
                className="border border-[#2C221E] text-[#2C221E] hover:bg-[#2C221E] hover:text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors"
              >
                Visit Our Atelier
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

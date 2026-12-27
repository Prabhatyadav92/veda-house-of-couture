import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Scissors, Layers, Crown, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

const PILLARS = [
  {
    icon: Layers,
    title: 'Curated Fabrics & Than',
    desc: 'From pure Banarasi silk and Chanderi to breathable cotton-linen and festive organza, every bolt of fabric is hand-selected for drape and longevity.',
  },
  {
    icon: Scissors,
    title: 'Bespoke Tailoring',
    desc: 'Precision stitching and custom-fitted silhouettes crafted in-house—ensuring every suit, blouse, and lehenga feels tailored exclusively to you.',
  },
  {
    icon: Crown,
    title: 'Bridal & Festive Couture',
    desc: 'Heirloom sarees, hand-worked zardozi lehengas, and wedding trousseau ensembles designed to make life’s milestone celebrations unforgettable.',
  },
  {
    icon: Sparkles,
    title: 'Rooted in Ballia',
    desc: 'Bringing quiet-luxury Indian couture and personal styling to Ratsar, Ballia—where warm hospitality meets modern design.',
  },
];

export default function About() {
  const { settings } = useSite();

  const defaultParagraphs = [
    'Founded by fashion designer Khushi Yadav in Ratsar, Ballia, VEDA — House of Couture was born from a lifelong love for Indian textiles, intricate handwork, and the quiet confidence of a well-tailored silhouette.',
    'Growing up in Ballia, Khushi saw firsthand how a thoughtfully chosen saree, a hand-stitched suit, or a crisp length of than fabric could turn everyday moments and family celebrations into lasting memories. With VEDARA’s evolution into VEDA — House of Couture, her vision is simple: to bring refined, boutique-grade fashion and bespoke tailoring right to the heart of Ballia.',
    'At VEDA, every piece is curated with intention—from unstitched designer suits, pure handloom sarees, and premium fabrics by the meter to custom-stitched bridal lehengas and festive couture. Each garment passes through the hands of skilled local tailors and artisans who honour traditional craftsmanship while embracing contemporary elegance.',
  ];

  const storyParagraphs =
    settings?.aboutStory?.length ? settings.aboutStory : defaultParagraphs;

  return (
    <div>
      {/* Editorial Hero Header */}
      <section className="bg-[#F2ECE4] border-b border-[#E5DDD3] py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B89758] mb-3">
            VEDA — House of Couture • Ratsar, Ballia
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2C221E] leading-tight mb-5">
            {settings?.aboutHeading || 'Tradition in Every Thread.'}
          </h1>
          <p className="text-sm sm:text-base text-[#6E625B] max-w-2xl mx-auto leading-relaxed">
            {settings?.aboutSubheading ||
              'The creative vision of Ballia fashion designer Khushi Yadav—blending heirloom Indian textiles, bespoke tailoring, and timeless feminine poise.'}
          </p>
        </div>
      </section>

      {/* Founder Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[3/4] bg-[#F2ECE4] overflow-hidden">
              <img
                src={
                  settings?.aboutImage ||
                  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85'
                }
                alt="Khushi Yadav — Founder & Fashion Designer, VEDA House of Couture"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#FAF8F5] border border-[#E5DDD3] p-5 sm:p-6 mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-right-6 lg:max-w-xs">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#B89758] mb-1">
                Founder &amp; Fashion Designer
              </p>
              <p className="font-serif text-2xl text-[#2C221E]">Khushi Yadav</p>
              <p className="text-xs text-[#6E625B] mt-1">
                Ratsar, Ballia • Uttar Pradesh
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-6 lg:pt-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758]">
              The Designer&apos;s Note
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2C221E] leading-snug">
              Crafted with Heart in Ballia, Tailored for Every Celebration.
            </h2>

            <div className="space-y-5">
              {storyParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#6E625B] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <blockquote className="border-l-2 border-[#B89758] pl-6 py-2 my-8 font-serif italic text-xl sm:text-2xl text-[#2C221E]">
              &ldquo;
              {settings?.aboutCraftsmanshipQuote ||
                'Every woman deserves a garment that honours her roots while feeling effortlessly hers—from the first drape of fabric to the final stitch.'}
              &rdquo;
              <footer className="not-italic font-sans text-[11px] uppercase tracking-[0.2em] text-[#6E625B] mt-3">
                — Khushi Yadav, Founder
              </footer>
            </blockquote>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#2C221E] text-[#FAF8F5] hover:bg-[#B89758] px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors"
              >
                Explore Collections <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                className="border border-[#2C221E] text-[#2C221E] hover:bg-[#2C221E] hover:text-[#FAF8F5] px-8 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors"
              >
                Visit Our Boutique
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars of VEDA */}
      <section className="bg-[#F2ECE4]/70 border-y border-[#E5DDD3] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-2">
              Our Craft
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#2C221E]">
              What Defines VEDA
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#FAF8F5] border border-[#E5DDD3] p-7 flex flex-col justify-between"
              >
                <div>
                  <Icon className="w-5 h-5 text-[#B89758] mb-4" strokeWidth={1.5} />
                  <h3 className="font-serif text-2xl text-[#2C221E] mb-3">{title}</h3>
                  <p className="text-xs sm:text-sm text-[#6E625B] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Boutique Invitation */}
      <section className="bg-[#2C221E] text-[#FAF8F5] py-16 sm:py-20 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-3">
            Ratsar, Ballia
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl mb-4">
            Experience Personal Styling With Khushi Yadav
          </h2>
          <p className="text-xs sm:text-sm text-[#FAF8F5]/80 leading-relaxed mb-8">
            Visit our flagship couture house for bridal trousseau consultations, custom suit &amp; blouse stitching, and handpicked fabrics.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-[#FAF8F5] text-[#2C221E] hover:bg-[#B89758] hover:text-white px-9 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}

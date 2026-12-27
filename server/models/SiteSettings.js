const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'main',
      unique: true,
    },
    announcementMessages: {
      type: [String],
      default: [
        'VEDA — House of Couture, Ratsar, Ballia • Enquire via WhatsApp for Custom Tailoring',
        'Suits • Sarees • Fabrics (Than / Cloth) • Bespoke Tailoring • Lehenga & Designer Wear',
        'New Festive & Bridal Trousseau Collection Now Live',
      ],
    },
    whatsappNumber: {
      type: String,
      default: '919820011223',
    },
    contactPhone: {
      type: String,
      default: '+91 98200 11223',
    },
    contactEmail: {
      type: String,
      default: 'concierge@vedacouture.in',
    },
    boutiqueAddress: {
      type: String,
      default: 'Main Road, Ratsar, Ballia, Uttar Pradesh 277123',
    },
    boutiqueHours: {
      type: String,
      default: 'Monday – Sunday: 10:30 AM – 8:30 PM',
    },
    instagramHandle: {
      type: String,
      default: '@veda.couture',
    },
    instagramUrl: {
      type: String,
      default: 'https://instagram.com/veda.couture',
    },
    mapEmbedUrl: {
      type: String,
      default:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.996303812606!2d72.83008947520172!3d18.92882028224565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c3d9b5f3d1%3A0x8c1e7e9f1b9c6e4!2sKala%20Ghoda%2C%20Fort%2C%20Mumbai%2C%20Maharashtra%20400001!5e0!3m2!1sen!2sin!2sin!4v1700000000000!5m2!1sen!2sin',
    },
    aboutHeading: {
      type: String,
      default: 'Tradition in Every Thread.',
    },
    aboutSubheading: {
      type: String,
      default:
        'The creative vision of Ballia fashion designer Khushi Yadav—blending heirloom Indian textiles, bespoke tailoring, and timeless feminine poise.',
    },
    aboutStory: {
      type: [String],
      default: [
        'Founded by fashion designer Khushi Yadav in Ratsar, Ballia, VEDARA’s evolution into VEDA — House of Couture was born from a lifelong love for Indian textiles, intricate handwork, and the quiet confidence of a well-tailored silhouette.',
        'Growing up in Ballia, Khushi saw firsthand how a thoughtfully chosen saree, a hand-stitched suit, or a crisp length of than fabric could turn everyday moments and family celebrations into lasting memories. Her vision is simple: to bring refined, boutique-grade fashion and bespoke tailoring right to the heart of Ballia.',
        'At VEDA, every piece is curated with intention—from unstitched designer suits, pure handloom sarees, and premium fabrics by the meter to custom-stitched bridal lehengas and festive couture. Each garment passes through the hands of skilled tailors and artisans who honour traditional craftsmanship while embracing contemporary elegance.',
      ],
    },
    aboutImage: {
      type: String,
      default:
        'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85',
    },
    aboutCraftsmanshipQuote: {
      type: String,
      default:
        'Every woman deserves a garment that honours her roots while feeling effortlessly hers—from the first drape of fabric to the final stitch.',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);

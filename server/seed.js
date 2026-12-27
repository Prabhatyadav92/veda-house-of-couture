require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');
const Review = require('./models/Review');
const SiteSettings = require('./models/SiteSettings');

const categoriesData = [
  {
    name: 'Suits',
    slug: 'suits',
    description: 'Handwoven Chanderi, Anarkali, and unstitched designer suit sets tailored for effortless grace.',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85',
    displayOrder: 1,
  },
  {
    name: 'Sarees',
    slug: 'sarees',
    description: 'Heirloom Banarasi Katan silk, Paithani, and handloom organza sarees with artisanal zari.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
    displayOrder: 2,
  },
  {
    name: 'Fabrics (Than / Cloth)',
    slug: 'fabrics',
    description: 'Pure silk, Belgian linen, organic mulmul, and hand-block printed than fabrics sold by the meter.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    displayOrder: 3,
  },
  {
    name: 'Tailoring (Stitching)',
    slug: 'tailoring',
    description: 'Bespoke blouse, suit, and bridal lehenga stitching by our master tailors in Ratsar, Ballia.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
    displayOrder: 4,
  },
  {
    name: 'Lehenga & Designer Wear',
    slug: 'lehenga-designer-wear',
    description: 'Bridal zardozi lehengas, Lucknowi chikankari ensembles, and statement festive couture.',
    image: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?auto=format&fit=crop&w=900&q=85',
    displayOrder: 5,
  },
];

const buildProducts = (catMap) => [
  {
    name: 'Aanya Chanderi Silk Kurta Set',
    slug: 'aanya-chanderi-silk-kurta-set',
    description:
      'An understated ivory Chanderi silk kurta adorned with delicate hand-worked zari piping along the neckline, paired with tapered raw-silk trousers and a sheer organza dupatta.',
    fabricDetails: '75% Pure Chanderi Silk, 25% Mulberry Silk. Lined with breathable cotton voile.',
    careInstructions: 'Dry clean only. Steam press on low heat with a muslin cloth.',
    sizingNotes: 'Relaxed straight fit. True to size. Model is 5\'8" wearing size S.',
    category: catMap['suits'],
    categorySlug: 'suits',
    price: 16500,
    discountPrice: 13900,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85',
        alt: 'Aanya Chanderi Silk Kurta Set front view',
      },
      {
        url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85',
        alt: 'Aanya Chanderi Silk Kurta Set detail',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ivory', hex: '#FAF8F5' },
      { name: 'Champagne', hex: '#D8C7B2' },
    ],
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isBestseller: false,
  },
  {
    name: 'Meher Zardozi Anarkali Ensemble',
    slug: 'meher-zardozi-anarkali-ensemble',
    description:
      'Flowing 16-kali crimson tissue anarkali featuring heirloom zardozi motifs on the bodice, designed for intimate evening celebrations and sangeet nights.',
    fabricDetails: 'Pure Silk Tissue with hand-embroidered zardozi & resham detailing.',
    careInstructions: 'Specialist dry clean only. Store folded in acid-free tissue.',
    sizingNotes: 'Fitted bodice with flared kalis. Custom length available via WhatsApp.',
    category: catMap['suits'],
    categorySlug: 'suits',
    price: 28500,
    discountPrice: null,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85',
        alt: 'Meher Zardozi Anarkali Ensemble',
      },
      {
        url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85',
        alt: 'Meher Anarkali silhouette',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Sindoor Red', hex: '#8B2626' },
      { name: 'Espresso', hex: '#2C221E' },
    ],
    isFeatured: true,
    isTrending: false,
    isNewArrival: true,
    isBestseller: true,
  },
  {
    name: 'Zoya Handloom Organza Sharara Set',
    slug: 'zoya-handloom-organza-sharara-set',
    description:
      'Sculpted pistachio organza peplum kurta paired with pleated silk sharara pants. Effortlessly light with subtle gota patti edging.',
    fabricDetails: '100% Handloom Silk Organza with pure crepe lining.',
    careInstructions: 'Dry clean only. Keep away from moisture.',
    sizingNotes: 'True to size. Elasticated sharara waist with side zip.',
    category: catMap['suits'],
    categorySlug: 'suits',
    price: 19800,
    discountPrice: 17200,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85',
        alt: 'Zoya Handloom Organza Sharara Set',
      },
      {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
        alt: 'Zoya Sharara drape',
      },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sage Mist', hex: '#A9B29F' },
      { name: 'Warm Ivory', hex: '#F2ECE4' },
    ],
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    isBestseller: true,
  },
  {
    name: 'Soraia Linen Tailored Blazer Dress',
    slug: 'soraia-linen-tailored-blazer-dress',
    description:
      'Double-breasted Belgian linen blazer dress cut with sharp architectural lapels and horn buttons—quiet luxury from gallery openings to evening dinners.',
    fabricDetails: '100% European Flax Linen with cupro satin half-lining.',
    careInstructions: 'Dry clean recommended or gentle cold hand wash.',
    sizingNotes: 'Structured shoulder, relaxed waist. Take your normal size.',
    category: catMap['tailoring'],
    categorySlug: 'tailoring',
    price: 14500,
    discountPrice: null,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
        alt: 'Soraia Linen Tailored Blazer Dress',
      },
      {
        url: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=85',
        alt: 'Soraia Blazer Dress side detail',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Oatmeal', hex: '#DFD3C3' },
      { name: 'Espresso', hex: '#2C221E' },
    ],
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isBestseller: false,
  },
  {
    name: 'Aria Bias-Cut Mulberry Silk Slip Dress',
    slug: 'aria-bias-cut-mulberry-silk-slip-dress',
    description:
      'Fluid bias-cut midi dress in heavy 22-momme mulberry silk that skims the silhouette effortlessly. Features delicate rouleau straps and a cowl back.',
    fabricDetails: '100% 22-Momme Mulberry Silk Charmeuse.',
    careInstructions: 'Dry clean only. Hang on padded hanger.',
    sizingNotes: 'Bias cut adapts gracefully to curves. Model is 5\'9" wearing size S.',
    category: catMap['tailoring'],
    categorySlug: 'tailoring',
    price: 12900,
    discountPrice: 10900,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85',
        alt: 'Aria Bias-Cut Mulberry Silk Slip Dress',
      },
      {
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
        alt: 'Aria Slip Dress movement',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Champagne Gold', hex: '#B89758' },
      { name: 'Obsidian', hex: '#1F1B18' },
    ],
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    isBestseller: true,
  },
  {
    name: 'Elena Pleated Wide-Leg Trouser & Vest Set',
    slug: 'elena-pleated-wide-leg-trouser-vest-set',
    description:
      'Minimalist two-piece suiting in breathable wool-viscose blend: a tailored waistcoat paired with high-waisted double-pleated trousers.',
    fabricDetails: '65% Viscose, 35% Fine Merino Wool.',
    careInstructions: 'Dry clean only.',
    sizingNotes: 'High-rise waist with generous leg drape.',
    category: catMap['tailoring'],
    categorySlug: 'tailoring',
    price: 15800,
    discountPrice: null,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=85',
        alt: 'Elena Pleated Wide-Leg Trouser Set',
      },
      {
        url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
        alt: 'Elena Suiting detail',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Warm Taupe', hex: '#8C7B70' },
      { name: 'Ivory', hex: '#FAF8F5' },
    ],
    isFeatured: false,
    isTrending: false,
    isNewArrival: false,
    isBestseller: true,
  },
  {
    name: 'Noor Katan Banarasi Handloom Saree',
    slug: 'noor-katan-banarasi-handloom-saree',
    description:
      'Woven over 180 hours by master karigars in Varanasi, this pure Katan silk saree features antique gold kadhua floral jaal and an heirloom pallu.',
    fabricDetails: '100% Pure Katan Mulberry Silk with tested gold zari. Includes unstitched blouse piece.',
    careInstructions: 'Dry clean only. Refold periodically to preserve zari.',
    sizingNotes: '5.5 meters saree + 0.9 meters matching blouse fabric.',
    category: catMap['sarees'],
    categorySlug: 'sarees',
    price: 42000,
    discountPrice: 37500,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
        alt: 'Noor Katan Banarasi Handloom Saree',
      },
      {
        url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=85',
        alt: 'Noor Banarasi pallu weave',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Antique Gold', hex: '#B89758' },
      { name: 'Deep Maroon', hex: '#5C1E22' },
    ],
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    isBestseller: true,
  },
  {
    name: 'Tara Chikankari & Mukaish Lehenga',
    slug: 'tara-chikankari-mukaish-lehenga',
    description:
      'Ethereal Lucknowi chikankari lehenga hand-embellished with subtle silver mukaish work, paired with a sculpted raw-silk choli and scalloped net dupatta.',
    fabricDetails: 'Pure Georgette with hand-worked Chikankari & Mukaish.',
    careInstructions: 'Specialist dry clean only.',
    sizingNotes: 'Bespoke blouse tailoring available on enquiry.',
    category: catMap['lehenga-designer-wear'],
    categorySlug: 'lehenga-designer-wear',
    price: 54000,
    discountPrice: null,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?auto=format&fit=crop&w=900&q=85',
        alt: 'Tara Chikankari Lehenga',
      },
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
        alt: 'Tara Lehenga embroidery detail',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Pearl Ivory', hex: '#F7F3EC' },
      { name: 'Blush Rose', hex: '#D9B6B0' },
    ],
    isFeatured: true,
    isTrending: false,
    isNewArrival: true,
    isBestseller: false,
  },
  {
    name: 'Ruhani Paithani Silk Heritage Saree',
    slug: 'ruhani-paithani-silk-heritage-saree',
    description:
      'Classic Maharashtra Paithani woven with vibrant peacock-inspired muniya borders and lustrous gold pallu, celebrating timeless ceremonial grace.',
    fabricDetails: '100% Pure Mulberry Silk handwoven in Yeola.',
    careInstructions: 'Dry clean only. Store wrapped in pure cotton.',
    sizingNotes: 'Standard 6.2 meters including unstitched blouse piece.',
    category: catMap['sarees'],
    categorySlug: 'sarees',
    price: 36000,
    discountPrice: 32400,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85',
        alt: 'Ruhani Paithani Silk Heritage Saree',
      },
      {
        url: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85',
        alt: 'Ruhani Paithani border detail',
      },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Emerald', hex: '#234D3C' },
      { name: 'Brushed Gold', hex: '#B89758' },
    ],
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    isBestseller: false,
  },
  {
    name: 'Kavya Organic Mulmul Co-ord Set',
    slug: 'kavya-organic-mulmul-co-ord-set',
    description:
      'Feather-light handspun mulmul shirt and relaxed drawstring palazzo crafted for warm Indian afternoons, finished with mother-of-pearl buttons.',
    fabricDetails: '100% GOTS-Certified Organic Cotton Mulmul.',
    careInstructions: 'Gentle cold machine wash or hand wash. Line dry in shade.',
    sizingNotes: 'Relaxed, airy silhouette. Size down for a closer fit.',
    category: catMap['fabrics'],
    categorySlug: 'fabrics',
    price: 6800,
    discountPrice: 5400,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
        alt: 'Kavya Organic Mulmul Co-ord Set',
      },
      {
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
        alt: 'Kavya Mulmul Co-ord relaxed fit',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Warm Beige', hex: '#F2ECE4' },
      { name: 'Terracotta', hex: '#A45A46' },
    ],
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    isBestseller: true,
  },
  {
    name: 'Ira Hand-Block Printed Linen Tunic',
    slug: 'ira-hand-block-printed-linen-tunic',
    description:
      'Bagru-inspired botanical motifs hand-block printed using natural vegetable dyes on breathable linen-cotton, tailored with side slits and cuffed sleeves.',
    fabricDetails: '60% European Linen, 40% Handloom Cotton.',
    careInstructions: 'Cold hand wash separately with mild detergent.',
    sizingNotes: 'Easy A-line tunic fit.',
    category: catMap['fabrics'],
    categorySlug: 'fabrics',
    price: 5900,
    discountPrice: null,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
        alt: 'Ira Hand-Block Printed Linen Tunic',
      },
      {
        url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85',
        alt: 'Ira Tunic fabric detail',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sandstone', hex: '#D8C7B2' },
      { name: 'Indigo', hex: '#2B3A55' },
    ],
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    isBestseller: false,
  },
  {
    name: 'Vanya Modal Satin Wrap Maxi',
    slug: 'vanya-modal-satin-wrap-maxi',
    description:
      'An effortless everyday wrap silhouette in silky plant-based modal satin that transitions seamlessly from studio mornings to sunset cocktails.',
    fabricDetails: '100% Lenzing Modal Satin.',
    careInstructions: 'Gentle hand wash cold, steam lightly.',
    sizingNotes: 'Adjustable wrap waist fits flexibly across sizes.',
    category: catMap['fabrics'],
    categorySlug: 'fabrics',
    price: 7900,
    discountPrice: 6500,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85',
        alt: 'Vanya Modal Satin Wrap Maxi',
      },
      {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
        alt: 'Vanya Wrap Maxi drape',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Espresso', hex: '#2C221E' },
      { name: 'Olive', hex: '#6B705C' },
    ],
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    isBestseller: true,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('Seeding VEDARA database...');

    // 1. Admin User (idempotent)
    const adminEmail = 'admin@vedara.in';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: 'Meera Kapoor (Founder)',
        email: adminEmail,
        password: 'Vedara@2026',
        role: 'admin',
      });
      console.log('Created admin user: admin@vedara.in / Vedara@2026');
    }

    // 2. Site Settings (idempotent)
    const existingSettings = await SiteSettings.findOne({ key: 'main' });
    if (!existingSettings) {
      await SiteSettings.create({ key: 'main' });
      console.log('Created default SiteSettings');
    }

    // 3. Categories (idempotent)
    const catMap = {};
    for (const cat of categoriesData) {
      let doc = await Category.findOne({ slug: cat.slug });
      if (!doc) {
        doc = await Category.create(cat);
      }
      catMap[cat.slug] = doc._id;
    }
    console.log('Categories ready:', Object.keys(catMap).length);

    // 4. Products (upsert by slug so categories stay in sync)
    const productsData = buildProducts(catMap);
    const createdProducts = [];
    for (const p of productsData) {
      const doc = await Product.findOneAndUpdate(
        { slug: p.slug },
        { $set: p },
        { new: true, upsert: true, runValidators: true }
      );
      createdProducts.push(doc);
    }
    console.log('Products ready:', createdProducts.length);

    // 5. Sample Reviews (idempotent)
    const sampleReviews = [
      {
        productSlug: 'aanya-chanderi-silk-kurta-set',
        name: 'Ananya Sharma',
        email: 'ananya.sharma@example.com',
        rating: 5,
        comment: 'The Chanderi sheen is extraordinary in person. Wore it for a daytime puja in Delhi and received endless compliments.',
      },
      {
        productSlug: 'aanya-chanderi-silk-kurta-set',
        name: 'Rhea Malhotra',
        email: 'rhea.m@example.com',
        rating: 5,
        comment: 'Impeccable finishing and the WhatsApp custom length adjustment made the fit effortless.',
      },
      {
        productSlug: 'noor-katan-banarasi-handloom-saree',
        name: 'Kavita Deshmukh',
        email: 'kavita.d@example.com',
        rating: 5,
        comment: 'A true heirloom piece. The antique gold zari has such refined warmth—nothing loud or garish.',
      },
      {
        productSlug: 'soraia-linen-tailored-blazer-dress',
        name: 'Tara Singhania',
        email: 'tara.s@example.com',
        rating: 4,
        comment: 'Tailoring rivals European luxury houses while feeling breathable for Mumbai weather.',
      },
      {
        productSlug: 'kavya-organic-mulmul-co-ord-set',
        name: 'Nandini Rao',
        email: 'nandini.rao@example.com',
        rating: 5,
        comment: 'Softest mulmul fabric I own. Elevated enough for brunch yet comfortable all day.',
      },
    ];

    for (const rev of sampleReviews) {
      const prod = createdProducts.find((p) => p.slug === rev.productSlug);
      if (prod) {
        const exists = await Review.findOne({ product: prod._id, email: rev.email });
        if (!exists) {
          await Review.create({
            product: prod._id,
            name: rev.name,
            email: rev.email,
            rating: rev.rating,
            comment: rev.comment,
          });
        }
      }
    }

    console.log('VEDARA database seed complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedDatabase();

import { Product, BlogPost, Review } from "./types";

export const CATEGORIES = [
  { id: "Makeup", name: "Makeup", count: 18, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80" },
  { id: "Skincare", name: "Skincare", count: 24, image: "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=500&q=80" },
  { id: "Hair Care", name: "Hair Care", count: 12, image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=500&q=80" },
  { id: "Fragrance", name: "Fragrance", count: 8, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80" },
  { id: "Body Care", name: "Body Care", count: 15, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=500&q=80" },
  { id: "Beauty Tools", name: "Beauty Tools", count: 10, image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=500&q=80" }
];

export const BRANDS = [
  { name: "CeraVe", logo: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=150&q=80" },
  { name: "Maybelline", logo: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=150&q=80" },
  { name: "L'Oréal", logo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=150&q=80" },
  { name: "Nivea", logo: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=150&q=80" },
  { name: "Dove", logo: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=150&q=80" },
  { name: "Garnier", logo: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=150&q=80" },
  { name: "Neutrogena", logo: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=150&q=80" },
  { name: "Revlon", logo: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=150&q=80" }
];

export const PRODUCTS: Product[] = [
  {
    id: "cerave-hydrating-cleanser",
    name: "CeraVe Hydrating Facial Cleanser",
    brand: "CeraVe",
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80"
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 4.8,
    reviewsCount: 154,
    description: "Developed with dermatologists, CeraVe Hydrating Facial Cleanser is a unique formula that cleanses, hydrates and helps restore the protective skin barrier with three essential ceramides (1, 3, 6-II). The formula also contains hyaluronic acid to help retain skin's natural moisture.",
    ingredients: "Purified Water, Glycerin, Cetearyl Alcohol, Ceramide 3, Ceramide 6-II, Ceramide 1, Hyaluronic Acid, Cholesterol, Phytosphingosine, Methylparaben, Propylparaben.",
    benefits: [
      "Cleanses and hydrates without stripping moisture",
      "Non-comedogenic, non-irritating and fragrance-free",
      "Formulated with 3 essential ceramides to protect barrier",
      "MVE Technology: Continually releases moisturizing ingredients for 24-hour hydration"
    ],
    howToUse: "Wet skin with lukewarm water. Massage cleanser into skin in a gentle, circular motion. Rinse well. Avoid direct contact with eyes.",
    price: 15.99,
    retailPrice: 15.99,
    wholesalePrice: 9.50,
    discount: 10,
    stock: 450,
    availability: "In Stock",
    tags: ["Cleanser", "Moisturizer", "Gentle", "Dermatologist Approved"]
  },
  {
    id: "maybelline-fit-me-foundation",
    name: "Maybelline Fit Me Matte + Poreless Liquid Foundation",
    brand: "Maybelline",
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80"
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 4.6,
    reviewsCount: 218,
    description: "Maybelline's Fit Me Matte + Poreless Liquid Foundation is America's #1 foundation for oily to normal skin. This lightweight foundation mattifies and refines pores and leaves a natural, seamless finish. Available in 40 shades to fit your skin tone perfectly.",
    ingredients: "Water, Cyclohexasiloxane, Nylon-12, Isododecane, Alcohol Denat., Cyclopentasiloxane, Peg-10 Dimethicone, Cetyl Peg/Ppg-10/1 Dimethicone, Peg-20.",
    benefits: [
      "Mattifies skin and refines pores for a natural finish",
      "Matches natural skin tone and controls shine",
      "Lightweight, breathable formula with medium coverage",
      "Dermatologist and allergy tested"
    ],
    howToUse: "Apply foundation onto skin and blend with fingertips or an applicator. Focus on areas with shine or visible pores.",
    price: 8.99,
    retailPrice: 8.99,
    wholesalePrice: 4.80,
    discount: 15,
    stock: 800,
    availability: "In Stock",
    tags: ["Foundation", "Matte", "America's Favorite", "Face Makeup"]
  },
  {
    id: "neutrogena-hydro-boost-gel",
    name: "Neutrogena Hydro Boost Water Gel Moisturizer",
    brand: "Neutrogena",
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=600&q=80"
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    rating: 4.7,
    reviewsCount: 195,
    description: "Instantly quench dry skin and boost skin's hydration level with Neutrogena Hydro Boost Water Gel. This oil-free, dermatologist-recommended formula is packed with hyaluronic acid, acting as a sponge for dry skin cells, moisturizing up to 48 hours.",
    ingredients: "Water, Dimethicone, Glycerin, Dimethicone/Vinyl Dimethicone Crosspolymer, Phenoxyethanol, Polyacrylamide, Cetearyl Olivate, Sorbitan Olivate, Sodium Hyaluronate.",
    benefits: [
      "Provides intense, continuous 48-hour hydration",
      "Absorbs quickly like a gel, hydrates deeply like a cream",
      "Oil-free, dye-free, non-comedogenic and perfect for under makeup",
      "Rich in purified Hyaluronic Acid"
    ],
    howToUse: "Apply evenly to face and neck daily after cleansing. Smooth gently until fully absorbed.",
    price: 19.99,
    retailPrice: 19.99,
    wholesalePrice: 12.00,
    discount: 0,
    stock: 12,
    availability: "Low Stock",
    tags: ["Moisturizer", "Gel", "Hyaluronic Acid", "Dry Skin"]
  },
  {
    id: "loreal-revitalift-serum",
    name: "L'Oréal Revitalift 1.5% Pure Hyaluronic Acid Serum",
    brand: "L'Oréal",
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.9,
    reviewsCount: 310,
    description: "The #1 serum in the world! L'Oréal Paris Revitalift Derm Intensives 1.5% Pure Hyaluronic Acid Serum is an intensive anti-aging moisture-plumping serum that hydrates skin immediately, visibly plumps in 1 week, and reduces wrinkles.",
    ingredients: "Water, Glycerin, Hydroxyethylpiperazine Ethane Sulfonic Acid, Sodium Hyaluronate, Peg-60 Hydrogenated Castor Oil, Secale Cereale Seed Extract / Rye Seed Extract, Calcium Pantothenate, Dipeptide Diaminobutyroyl Benzylamide Diacetate.",
    benefits: [
      "Instantly relief dry skin, restores skin bounce",
      "Visibly plumps skin and reduces fine wrinkles",
      "Fragrance-free, paraben-free, mineral oil-free, synthetic dye-free",
      "Suitable for all skin types, tested by dermatologists"
    ],
    howToUse: "Apply 2-3 drops to clean, damp face and neck morning and night. Follow with your favorite moisturizer.",
    price: 24.99,
    retailPrice: 24.99,
    wholesalePrice: 15.50,
    discount: 20,
    stock: 200,
    availability: "In Stock",
    tags: ["Serum", "Anti-Aging", "Hyaluronic Acid", "World No.1"]
  },
  {
    id: "dove-moisture-shampoo",
    name: "Dove Daily Moisture Therapy Nourishing Shampoo",
    brand: "Dove",
    category: "Hair Care",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1527799881356-62c14f475680?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.5,
    reviewsCount: 88,
    description: "To help prevent damage done by daily wear and tear, Dove Daily Moisture Shampoo progressively nourishes hair, leaving it feeling healthier, softer, and up to 5x smoother. Formulated with Pro-Moisture Complex, it works from deep within.",
    ingredients: "Water, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Sodium Chloride, Glycerin, Dimethiconol, Fragrance, Pro-Moisture Complex, Citric Acid.",
    benefits: [
      "Nourishes normal and dry hair from within",
      "Protects hair against daily damage",
      "Leaves hair feeling touchably soft and resilient",
      "Suitable for daily use"
    ],
    howToUse: "Apply to wet hair, lather, massage into scalp, and rinse thoroughly. For best results, follow with Dove Daily Moisture Conditioner.",
    price: 6.49,
    retailPrice: 6.49,
    wholesalePrice: 3.50,
    discount: 5,
    stock: 600,
    availability: "In Stock",
    tags: ["Shampoo", "Hair Therapy", "Daily Care", "Moisture"]
  },
  {
    id: "luxury-perfume-anngys",
    name: "Golden Sands Luxury Eau de Parfum",
    brand: "Revlon",
    category: "Fragrance",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.9,
    reviewsCount: 42,
    description: "Golden Sands is a rich, warm, and captivating fragrance featuring top notes of sweet vanilla orchid, a heart of solar amber, and a lingering base of cedarwood and white musk. Crafted for the bold, sophisticated individual.",
    ingredients: "Alcohol Denat., Fragrance (Parfum), Water (Aqua), Benzyl Salicylate, Limonene, Linalool, Coumarin, Citral.",
    benefits: [
      "Long-lasting fragrance (up to 12 hours wear)",
      "Sensual, premium glass display bottle",
      "Hypoallergenic ingredients safe for skin pulse points",
      "Makes a majestic, high-end gift"
    ],
    howToUse: "Spray directly onto pulse points (wrists, neck, behind ears) from 6 inches away. Do not rub skin after application.",
    price: 49.99,
    retailPrice: 49.99,
    wholesalePrice: 28.00,
    discount: 10,
    stock: 85,
    availability: "In Stock",
    tags: ["Fragrance", "Perfume", "Luxury", "Amber Sweet"]
  },
  {
    id: "garnier-micellar-water",
    name: "Garnier SkinActive Micellar Cleansing Water All-in-1",
    brand: "Garnier",
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
    gallery: ["https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80"],
    rating: 4.7,
    reviewsCount: 172,
    description: "This all-in-1 micellar cleansing water is surprisingly powerful yet gentle on skin. It is specially formulated to effectively cleanse, remove makeup, and refresh skin. Like a magnet, micelles capture and lift away dirt, oil and makeup without harsh rubbing.",
    ingredients: "Water, Hexylene Glycol, Glycerin, Disodium Cocoamphodiacetate, Disodium Edta, Poloxamer 184, Polyaminopropyl Biguanide.",
    benefits: [
      "Removes cosmetics, dirt, and impurities in one swipe",
      "No harsh rubbing required, perfect for eyes and lips",
      "Cruelty-free, oil-free, fragrance-free, alcohol-free",
      "Hydrates as it cleanses"
    ],
    howToUse: "Pour onto a cotton pad. Press pad gently against skin, eyes, or lips and hold for a few seconds. Gently wipe away. No rinsing required.",
    price: 9.49,
    retailPrice: 9.49,
    wholesalePrice: 5.50,
    discount: 12,
    stock: 0,
    availability: "Out of Stock",
    tags: ["Cleanser", "Micellar Water", "Makeup Remover", "Gentle Care"]
  },
  {
    id: "jade-roller-beauty-tool",
    name: "Premium Jade Face Roller & Gua Sha Set",
    brand: "Revlon",
    category: "Beauty Tools",
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80"
    ],
    rating: 4.8,
    reviewsCount: 96,
    description: "An ancient beauty ritual! Hand-crafted from 100% genuine Xiuyan Jade, this premium face roller and scrapper set stimulates lymphatic drainage, boosts blood circulation, tightens pores, and helps your facial serums penetrate deeper.",
    ingredients: "100% Genuine Xiuyan Jade, reinforced zinc-alloy rust-free frame.",
    benefits: [
      "Reduces puffiness, eye bags and fine lines",
      "Relieves facial tension and contours jawlines",
      "Cools and refreshes skin instantly",
      "Includes a custom instructional booklet and travel bag"
    ],
    howToUse: "Keep in the fridge before use for extra cooling. Roll gently in outward and upward directions on forehead, cheeks, jaw and neck.",
    price: 14.99,
    retailPrice: 14.99,
    wholesalePrice: 8.00,
    discount: 0,
    stock: 120,
    availability: "In Stock",
    tags: ["Face Roller", "Gua Sha", "Beauty Tools", "Natural Stone"]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "skincare-routine-101",
    title: "The Ultimate Daily Skincare Routine: Step-by-Step Guide",
    category: "Skincare",
    excerpt: "Confused about whether to apply serum before moisturizer? We break down the perfect dermatologist-approved routine for radiant, healthy skin.",
    content: `
Dermatologists agree that the sequence in which you apply your skincare products is just as important as the products themselves. Your skin's primary function is to keep things out, but the active ingredients in your skincare need to get in. 

Here is the perfect step-by-step beauty sequence for both morning and evening:

### Morning Routine: Protection & Hydration
The morning routine is all about defense against environmental factors, pollution, and UV rays.
1. **Cleanse**: Start with a gentle water-based cleanser (like the CeraVe Hydrating Cleanser) to wash away overnight oils and sweat.
2. **Tone**: Apply a hydrating toner or essence to balance skin pH and prime it for absorption.
3. **Serum**: Press a couple of drops of Vitamin C or Hyaluronic Acid (like L'Oréal Revitalift) into the skin to brighten and lock in initial moisture.
4. **Eye Cream**: Tap a small amount around your orbital bone.
5. **Moisturizer**: Use a lightweight gel cream (like Neutrogena Hydro Boost Water Gel) to seal in active serums.
6. **Sunscreen**: The most important step! Never skip SPF 30+ to protect your skin barrier.

### Night Routine: Repair & Renewal
Nighttime is when your skin regenerates and repairs itself from the daily stressors.
1. **Double Cleanse**: Use Micellar Cleansing Water first to dissolve makeup and sebum, followed by your facial cleanser to wash it clean.
2. **Treat (Exfoliate / Retinoids)**: 2-3 times a week, apply chemical exfoliants (AHA/BHA) or retinoids to stimulate cell turnover.
3. **Moisturize / Night Cream**: Use a slightly richer cream or face oil to nourish skin barrier over 8 hours of sleep.

By sticking to this structured discipline, you'll see a dramatic improvement in skin texture and clarity within 2-4 weeks!
    `,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    date: "July 8, 2026",
    author: "Elena Vance",
    readTime: "4 min read"
  },
  {
    id: "makeup-trends-summer",
    title: "Summer Makeup Trends: Glowy, Natural & Minimalist",
    category: "Makeup",
    excerpt: "This season is all about light-weight skin-breathing textures. Discover how to get the 'Clean Girl' aesthetic with minimal products.",
    content: `
Heavy baking and thick contouring are officially taking a backseat. This summer, the beauty community is celebrating natural skin textures, hyper-hydration, and high-shine accents. The goal is to look effortlessly sun-kissed and fresh-faced.

Here is how you can easily replicate the trendy Summer Glass Skin look:

1. **Focus on the Skin Prep**: Glowy makeup starts with rich skincare. Dampen your face with water, pat in hyaluronic acid, and seal with a glowing sun cream.
2. **Swap to Skin Tints or Matte Foundations**: Instead of full-coverage creams, use a lightweight, breathable, matte-refined foundation (like Maybelline Fit Me) applied only to zones where you need to even out discoloration. 
3. **Cream over Powder**: Blend cream blush and liquid highlights onto your cheekbones. Cream merges seamlessly into the skin, avoiding the dry, powdery mask appearance.
4. **Feathery Brows**: Use a clear laminating brow gel to brush brow hairs upward for an instant eye-lifting effect.
5. **Glossy Lips**: Line your lips with a neutral shade and apply a generous coating of nourishing lip oil or clear gloss.

These subtle updates will keep your makeup looking fresh and crease-free, even under direct summer sun!
    `,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    date: "July 2, 2026",
    author: "Chloe Dubois",
    readTime: "3 min read"
  },
  {
    id: "hair-care-guide-oil",
    title: "How to Use Hair Oils to Revive Damaged Strands",
    category: "Hair Care",
    excerpt: "Struggling with frizzy hair, split ends, or dryness? Read our comprehensive oiling guide to bring back mirror-like shine.",
    content: `
Hair oiling is a centuries-old practice that acts as a deep conditioner and barrier sealant. When hair is dry or damaged, the outer cuticle lifts, allowing valuable moisture to escape and causing frizzy, brittle ends.

### Choosing Your Hair Oil
- **Argan Oil**: Often called 'liquid gold', it is rich in fatty acids and antioxidants. Excellent as a lightweight finishing serum.
- **Coconut Oil**: One of the few oils proven to penetrate deep into the hair shaft, reducing protein loss. Great as a pre-shampoo mask.
- **Jojoba Oil**: Mimics our natural scalp sebum, making it perfect for soothing dry, flaky scalps.

### How to Apply Hair Oil for Maximum Repair:
1. **Pre-Wash Deep Treatment**: Section dry hair. Warm a few tablespoons of oil in your palms, massage thoroughly from scalp to ends, wrap in a warm towel, and leave for 1 to 2 hours. Wash with Dove Nourishing Shampoo.
2. **Post-Wash Sealant**: After towel-drying hair, rub 2 drops of Argan oil in your palms and run them through the bottom half of your damp strands. This locks in the water and prevents frizzing as it air-dries.
3. **Nighttime End-Therapy**: If your ends are excessively split, tap a single drop of oil on them before sleeping.

Try incorporating this ritual once a week to experience stronger, glossier hair with 80% fewer split ends!
    `,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80",
    date: "June 25, 2026",
    author: "Marcus Aurel",
    readTime: "5 min read"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    userName: "Sandra Thorne",
    rating: 5,
    date: "July 5, 2026",
    comment: "Anngys Cosmetics is our absolute go-to! We buy in bulk for our beauty salon chain, and their wholesale pricing is unbeatable. 100% authentic CeraVe and Maybelline foundation shipments arrive perfectly packed every single time.",
    isVerified: true,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    type: "business"
  },
  {
    id: "rev-2",
    userName: "Michael K.",
    rating: 5,
    date: "June 29, 2026",
    comment: "I bought the CeraVe Hydrating Cleanser and the L'Oreal serum for personal use. They are indeed fully authentic (checked batch codes immediately!). Shipping was fast, and customer support on WhatsApp was extremely friendly.",
    isVerified: true,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
    type: "retail"
  },
  {
    id: "rev-3",
    userName: "Amanda Sterling",
    rating: 5,
    date: "June 15, 2026",
    comment: "Highly recommend their wholesale service. I registered my online beauty store through their wholesale form, and a dedicated account manager contacted me within 3 hours. Best bulk discounts in the country, hands down!",
    isVerified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    type: "business"
  },
  {
    id: "rev-4",
    userName: "Lina Vance",
    rating: 5,
    date: "June 02, 2026",
    comment: "The Premium Jade roller is simply incredible! Beautiful cooling effect, heavy and authentic stone, and the Gua Sha scrapper has done wonders for contouring my jawline. Excellent packaging.",
    isVerified: true,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80",
    type: "retail"
  }
];

export const FAQS = [
  {
    question: "Are all your cosmetics authentic?",
    answer: "Yes, 100%! We guarantee that all cosmetics, makeup, and skincare items are direct from the authorized manufacturers and global brand distributors. We do not deal in replicas, expired batches, or counter-feits under any circumstance. Batch code verification is fully welcomed!"
  },
  {
    question: "How do I apply for wholesale pricing?",
    answer: "It's simple! Click on the 'Wholesale' tab in our header, fill out the Wholesale Registration Form with your business details, and submit it. A dedicated Account Manager will review your inquiry and contact you with a wholesale catalog and custom pricing structure within 24 hours."
  },
  {
    question: "Do you have a minimum order volume for bulk buyers?",
    answer: "While there is no strict hard limit to place an inquiry, bulk discount tiers are fully optimized starting at orders over $500 or quantities of 20+ units per product item."
  },
  {
    question: "How long does shipping and delivery take?",
    answer: "We offer fast nationwide delivery. Typical transit times are 1-3 business days after order confirmation. Retail orders over $100 and wholesale orders over $1,000 receive complimentary free shipping!"
  },
  {
    question: "What payment channels do you support?",
    answer: "We offer completely secure checkouts supporting Visa, Mastercard, PayPal, local Mobile Money accounts, direct Bank Transfer, and Cash on Delivery (if offered for your zip code)."
  }
];

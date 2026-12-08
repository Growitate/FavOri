import { IMAGES } from './images';

export const PRODUCT_CATEGORIES = [
  'All',
  'Hand-Knotted',
  'Hand-Tufted',
  'Handloom',
  'Indo-Nepali & Tibetan',
  'Flatweave & Dhurries',
  'Modern Abstract',
  'Traditional & Oriental',
  'Floral & Geometric',
  'Custom Designed',
];

export const PRODUCTS = [
  {
    id: 'hand-knotted-heritage-medallion',
    slug: 'hand-knotted-heritage-medallion',
    name: 'Hand-Knotted Heritage Medallion',
    category: 'Hand-Knotted',
    categories: ['Hand-Knotted'],
    featured: true,
    shortDescription:
      'Classic Persian-inspired central medallion woven knot by knot in rich terracotta, indigo navy, and ivory wool.',
    fullDescription:
      'Woven on vertical looms with fine hand-spun wool, this heritage medallion carpet pairs deep crimson-terracotta and midnight navy tones with delicate floral vine borders and natural cotton fringe. Built for enduring luxury in formal living rooms and executive suites.',
    priceLabel: 'Price on request',
    image: IMAGES.productHandKnottedMedallion,
    specs: {
      material: '100% Hand-Spun New Zealand & Indian Wool',
      sizeOptions: 'Standard room sizes (6x9 ft, 8x10 ft, 9x12 ft) & bespoke dimensions',
      pile: '9mm – 12mm hand-sheared dense pile',
      finish: 'Herbal wash & hand-knotted cotton fringe',
      moq: 'On request (sample & bulk tiers available)',
    },
  },
  {
    id: 'hand-tufted-sculpted-sunburst',
    slug: 'hand-tufted-sculpted-sunburst',
    name: 'Hand-Tufted Sculpted Sunburst',
    category: 'Hand-Tufted',
    categories: ['Hand-Tufted'],
    featured: true,
    shortDescription:
      'Radiating multi-tone wave geometry with crisp hand-carved relief in plush New Zealand and Indian wool.',
    fullDescription:
      'Crafted by skilled artisans using precision hand-tufting and multi-level hand carving, this statement square carpet showcases flowing teal, navy, slate, and ivory bands radiating from a central medallion. Ideal for contemporary residences, lounges, and custom hospitality suites.',
    priceLabel: 'Price on request',
    image: IMAGES.productHandTuftedSunburst,
    specs: {
      material: '100% Virgin Wool (customizable in Wool-Viscose blend)',
      sizeOptions: 'Square & custom room sizes (e.g., 8x8 ft, 10x10 ft, 12x12 ft)',
      pile: '12mm – 16mm carved cut pile',
      finish: 'Natural latex backing with heavy cotton canvas & hand-bound edge',
      moq: 'On request',
    },
  },
  {
    id: 'flatweave-dhurries-kilims',
    slug: 'flatweave-dhurries-kilims',
    name: 'Flatweave Dhurries & Kilims',
    category: 'Flatweave & Dhurries',
    categories: ['Flatweave & Dhurries'],
    featured: true,
    shortDescription:
      'Durable, reversible floor textiles featuring clean contemporary geometry and breathable natural fibers.',
    fullDescription:
      'Woven flat without pile on traditional pit and frame looms, our dhurries and kilims offer reversible longevity, crisp geometric borders, and effortless maintenance for modern residences and boutique spaces.',
    priceLabel: 'Price on request',
    image: IMAGES.productFlatweave,
    specs: {
      material: 'Carded Wool, Combed Cotton & Hemp-Jute blends',
      sizeOptions: 'Runners, standard area formats & custom multi-unit sets',
      pile: 'Flatweave (4mm – 6mm low profile)',
      finish: 'Reversible structure with braided or tucked selvage',
      moq: 'On request',
    },
  },
  {
    id: 'handloom-carpets',
    slug: 'handloom-carpets',
    name: 'Handloom Carpets',
    category: 'Handloom',
    categories: ['Handloom'],
    featured: false,
    shortDescription:
      'Manually woven on traditional looms with rich Tip Shear, High-Low, Striped, and Natural DP Wool textures.',
    fullDescription:
      'Woven manually on traditional handlooms in Single Back and Double Back constructions, our handloom carpets offer refined contemporary textures — from Tip Shear loop-and-cut effects and High-Low relief to Rainbow and Natural Yarn DP Wool finishes.',
    priceLabel: 'Price on request',
    image: IMAGES.productHandloom,
    specs: {
      material: 'Indian Fine Wool, New Zealand Wool, Viscose & Natural DP Wool',
      sizeOptions: 'Standard sizes (4×6 to 12×15 ft) & bespoke room dimensions',
      pile: 'All loop, cut pile, Tip Shear & High-Low dimensional textures',
      finish: 'Single Back or Double Back woven structure, washed & edge-bound',
      moq: 'On request (sample & bulk tiers available)',
    },
  },
  {
    id: 'indo-nepali-tibetan-carpets',
    slug: 'indo-nepali-tibetan-carpets',
    name: 'Indo-Nepali & Tibetan Carpets',
    category: 'Indo-Nepali & Tibetan',
    categories: ['Indo-Nepali & Tibetan'],
    featured: false,
    shortDescription:
      'Handcrafted with traditional Himalayan artistry, pairing premium wool and silk for timeless tactile depth.',
    fullDescription:
      'Combining heritage Tibetan knotting mastery with sophisticated contemporary aesthetics, our Indo-Nepali carpets showcase rich tonal striations, plush hand-carded wool, and subtle silk luster tailored for luxury residential and architectural spaces.',
    priceLabel: 'Price on request',
    image: IMAGES.productIndoNepali,
    specs: {
      material: 'Himalayan & New Zealand Wool, Pure Silk & Wool-Silk blends',
      sizeOptions: 'Standard area formats & custom architectural footprints',
      pile: '8mm – 14mm hand-knotted plush pile',
      finish: 'Natural wash, lustrous hand-shearing & cotton/wool foundation',
      moq: 'On request',
    },
  },
  {
    id: 'modern-abstract-rugs',
    slug: 'modern-abstract-rugs',
    name: 'Modern Abstract Rugs',
    category: 'Modern Abstract',
    categories: ['Modern Abstract'],
    featured: false,
    shortDescription:
      'Expressive contemporary compositions with fluid forms, layered colour palettes, and 3D carved relief.',
    fullDescription:
      'Designed for modern living rooms, executive lounges, and boutique hospitality interiors, our Modern Abstract collection translates bold painterly strokes and organic geometry into plush hand-tufted, handloom, and hand-knotted floor art.',
    priceLabel: 'Price on request',
    image: IMAGES.productModernAbstract,
    specs: {
      material: 'New Zealand Wool, Indian Fine Wool & Viscose lustre accents',
      sizeOptions: '4×6, 5×8, 6×9, 8×10, 9×12, 10×14, 12×15 ft & custom sizes',
      pile: '10mm – 16mm multi-level carved cut & loop pile',
      finish: 'Hand-carved bevels, soft latex & heavy cotton canvas backing',
      moq: 'On request',
    },
  },
  {
    id: 'traditional-oriental-carpets',
    slug: 'traditional-oriental-carpets',
    name: 'Traditional & Oriental Carpets',
    category: 'Traditional & Oriental',
    categories: ['Traditional & Oriental'],
    featured: false,
    shortDescription:
      'Intricate Persian, Oriental, Ziegler, and Gabbeh motifs knotted by hand for enduring heirloom elegance.',
    fullDescription:
      'Rooted in centuries-old Indian weaving heritage, our Traditional & Oriental carpets feature finely balanced medallions, vintage Ziegler washes, and warm tribal Gabbeh artistry — crafted knot by knot in wool and silk for multi-generational durability.',
    priceLabel: 'Price on request',
    image: IMAGES.productTraditionalOriental,
    specs: {
      material: 'Indian Fine Wool, New Zealand Wool, Pure Silk & Wool-Silk Blend',
      sizeOptions: 'Standard heirloom proportions & custom grand-room sizes',
      pile: 'Hand-knotted dense pile (verified KPSI & quality notation)',
      finish: 'Antique/heritage wash, visible reverse knots & warp-thread fringes',
      moq: 'On request',
    },
  },
  {
    id: 'floral-geometric-designs',
    slug: 'floral-geometric-designs',
    name: 'Floral & Geometric Designs',
    category: 'Floral & Geometric',
    categories: ['Floral & Geometric'],
    featured: false,
    shortDescription:
      'Sculpted botanical motifs and crisp architectural patterns crafted across wool, tufted, and Moroccan styles.',
    fullDescription:
      'Balancing organic floral grace with clean contemporary geometry, this collection spans carved botanicals, minimalist diamond trellises, and boho Moroccan textures — adaptable to any colour specification or room dimension.',
    priceLabel: 'Price on request',
    image: IMAGES.productFloralGeometric,
    specs: {
      material: '100% Virgin Wool, Wool-Viscose, Cotton & natural fiber blends',
      sizeOptions: '4×6, 5×8, 6×9, 8×10, 9×12, 10×14, 12×15 ft & all custom sizes',
      pile: '8mm – 16mm carved cut-pile, loop-pile or flatweave',
      finish: 'Precision hand-carving, colour-matched edges & quality inspection',
      moq: 'On request',
    },
  },
  {
    id: 'custom-designed-carpets',
    slug: 'custom-designed-carpets',
    name: 'Custom Designed Carpets',
    category: 'Custom Designed',
    categories: ['Custom Designed'],
    featured: false,
    shortDescription:
      'Bespoke sizes, exclusive patterns, material blends, pile heights, and CAD development tailored to your brand.',
    fullDescription:
      'Built around buyer specifications from concept to dispatch, our Custom Designed Carpets program supports customized sizes and shapes, exclusive motifs, exact colour matching, material and pile-height selection, and CAD design approval before bulk production.',
    priceLabel: 'Price on request',
    image: IMAGES.productCustomDesigned,
    specs: {
      material: 'Indian Fine Wool, New Zealand Wool, Silk, Viscose, Cotton or blends',
      sizeOptions: 'Any custom size, runner, round, organic or architectural shape',
      pile: 'Custom pile height & construction (Hand-Knotted, Tufted, Handloom, Flatweave)',
      finish: 'CAD artwork visualization, strike-off approval & export-grade packing',
      moq: 'On request (private-label & trade programs supported)',
    },
  },
];

export const WOOL_MATERIALS = [
  {
    id: 'new-zealand-wool',
    index: '01',
    name: 'New Zealand Wool',
    category: 'Pure Wool',
    description: 'Long-staple, ultra-soft, high-resilience luxury wool.',
  },
  {
    id: 'indian-fine-wool',
    index: '02',
    name: 'Indian Fine Wool',
    category: 'Pure Wool',
    description: 'Durable, lustrous heritage yarn ideal for dense weaves.',
  },
  {
    id: 'viscose',
    index: '03',
    name: 'Viscose',
    category: 'Cellulose & Sheen',
    description: 'Silky surface sheen with smooth, fluid drape.',
  },
  {
    id: 'tencel',
    index: '04',
    name: 'Tencel',
    category: 'Cellulose & Sheen',
    description: 'Eco-friendly, silky-soft botanical cellulose fiber.',
  },
  {
    id: 'blended',
    index: '05',
    name: 'Blended',
    category: 'Signature Blend',
    description: 'Custom multi-fiber blends balanced for texture and value.',
  },
  {
    id: 'new-zealand-viscose-wool',
    index: '06',
    name: 'New Zealand Viscose Wool',
    category: 'Signature Blend',
    description: 'Plush wool warmth accented with luminous viscose luster.',
  },
  {
    id: 'botanical-silk',
    index: '07',
    name: 'Botanical Silk',
    category: 'Cellulose & Sheen',
    description: 'Plant-derived silk sheen for refined tonal highlights.',
  },
  {
    id: '2-ply',
    index: '08',
    name: '2-Ply',
    category: 'Yarn Construction',
    description: 'Tightly twisted double-strand yarn for crisp definition.',
  },
  {
    id: 'bamboo-wool',
    index: '09',
    name: 'Bamboo Wool',
    category: 'Signature Blend',
    description: 'Soft, naturally luminous wool-and-bamboo fiber blend.',
  },
  {
    id: 'hand-spun-wool',
    index: '10',
    name: 'Hand-Spun Wool',
    category: 'Artisanal Wool',
    description: 'Artisanal organic texture with rich natural abrash.',
  },
];

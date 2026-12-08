export const SITE = {
  brandName: 'FavOri Expo',
  wordmark: 'FavOri Expo',
  tagline: 'Crafting Luxury Under Every Step',
  subTagline: 'Crafted with Tradition. Designed for Modern Living.',
  descriptor: 'Carpets & Rugs | Handmade Craftsmanship | Custom Design Development',
  closingTagline: 'Where traditional craftsmanship meets timeless elegance.',
  buyerSegments: [
    'Importers',
    'Wholesalers',
    'Retailers',
    'Interior Designers',
    'Distributors',
    'Private-Label Brands',
  ],
  certification: 'ISO Certified',
  credentials: {
    gstin: '09CAHPA5787M1Z3',
    pan: 'CAHPA5787M',
    iec: 'CAHPA5787M',
  },
  address: {
    line1: 'Ghamahapur, Bhadohi Bypass Road',
    city: 'Bhadohi',
    state: 'Uttar Pradesh',
    postalCode: '221401',
    country: 'India',
    short: 'Bhadohi, Uttar Pradesh – 221401, India',
    full: 'Ghamahapur, Bhadohi Bypass Road, Bhadohi, Uttar Pradesh – 221401, India',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ghamahapur,+Bhadohi+Bypass+Road,+Bhadohi,+Uttar+Pradesh+221401,+India',
  },
  email: 'favori.expo@gmail.com',
  phoneDisplay: '+91 96965 25695',
  phoneRaw: '9696525695',
  telHref: 'tel:+919696525695',
  phoneSecondaryDisplay: '+91 72670 34592',
  phoneSecondaryRaw: '7267034592',
  telSecondaryHref: 'tel:+917267034592',
  whatsappUrl: 'https://wa.me/919696525695',
  whatsappDisplay: '9696525695',
  social: {
    instagram: 'https://www.instagram.com/favoriexpo?fqnt=MW5nb203dmJhMmJxbg==',
    instagramHandle: '@favoriexpo',
    facebook: 'https://www.facebook.com/share/1E4p3SBhxm/',
    facebookLabel: 'FavOri Expo',
  },
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  ctaLabel: 'Request a Quote',
};

export function buildWhatsAppQuoteUrl(message) {
  const encoded = encodeURIComponent(message);
  return `${SITE.whatsappUrl}?text=${encoded}`;
}

export function buildMailtoQuoteUrl(subject, body) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

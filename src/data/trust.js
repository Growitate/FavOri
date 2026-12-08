/**
 * Verified trust metrics, partner categories, and trust badges for FavOri Expo.
 */
export const TRUST_DATA = {
  heading: 'Trusted by global trade & design buyers',
  subtitle:
    'Welcoming carpet sourcing and customized product development enquiries from international buyers worldwide.',

  // International buyer segments from the FavOri Expo catalogue
  partnerPlaceholders: [
    { id: 'importers', name: 'Importers', category: 'Global Sourcing' },
    { id: 'wholesalers', name: 'Wholesalers', category: 'Bulk Distribution' },
    { id: 'retailers', name: 'Retailers', category: 'Curated Collections' },
    { id: 'interior-designers', name: 'Interior Designers', category: 'Bespoke Projects' },
    { id: 'distributors', name: 'Distributors', category: 'Regional Supply' },
    { id: 'private-label', name: 'Private-Label Brands', category: 'Custom Development' },
  ],

  // 4 animated stat counters on scroll.
  stats: [
    {
      id: 'experience',
      label: 'Years of Experience',
      numericTarget: 16,
      suffix: '',
      note: '16 years of master weaving craft',
    },
    {
      id: 'projects',
      label: 'Projects Delivered',
      numericTarget: 500,
      suffix: '+',
      note: 'Custom & bulk orders fulfilled',
    },
    {
      id: 'rating',
      label: 'Client Rating',
      numericTarget: null,
      displayValue: '4–5★',
      note: 'Good · Consistently 4 to 5 star rated',
    },
    {
      id: 'countries',
      label: 'Countries Served',
      numericTarget: 5,
      suffix: '+',
      note: 'Global export footprint',
      tags: ['USA', 'UK', 'Kuwait', 'Dubai', 'Canada'],
    },
  ],

  // Trust & capability badges
  trustBadges: [
    {
      id: 'iso-certified',
      title: 'ISO Certified Manufacturer',
      detail: 'GST & IEC registered Indian carpet exporter',
      icon: 'BadgeCheck',
    },
    {
      id: 'loom-verified',
      title: 'Artisan-Direct Manufacturing',
      detail: 'Bhadohi weaving hub, direct loom supervision',
      icon: 'ShieldCheck',
    },
    {
      id: 'custom-sampling',
      title: 'Strike-Off Sampling Ready',
      detail: 'Pre-production CAD, dye & weave approval',
      icon: 'Layers',
    },
    {
      id: 'export-packing',
      title: 'Exporting to 5+ Countries',
      detail: 'USA, UK, Kuwait, Dubai, Canada & more',
      icon: 'Globe',
    },
  ],
};

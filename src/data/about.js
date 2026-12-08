import { IMAGES } from './images';

export const ABOUT_DATA = {
  hero: {
    eyebrow: 'About FavOri Expo · Carpet Manufacturer',
    heading: 'Crafted with Tradition. Designed for Modern Living.',
    lead: 'An Indian carpet and rug manufacturer dedicated to handmade craftsmanship, contemporary design, and custom product development for international markets.',
    image: IMAGES.aboutHeroCraft,
    secondaryImage: IMAGES.aboutProductionScale,
  },
  story: {
    eyebrow: 'About Us',
    heading: 'Where traditional craftsmanship meets timeless elegance.',
    paragraph:
      'FavOri Expo is an Indian carpet and rug business dedicated to offering beautifully crafted carpets that combine traditional craftsmanship with contemporary design and premium quality. We specialize in a diverse range of handmade carpets and rugs, bringing together skilled artisan techniques, carefully selected materials, and sophisticated designs to meet the evolving requirements of international markets.',
    supporting:
      'Our commitment is to deliver products that reflect quality, creativity, craftsmanship, and customer satisfaction — supporting buyers in developing carpet collections that reflect their brand identity and market preferences.',
  },
  missionVision: [
    {
      id: 'mission',
      label: 'Our Commitment',
      text: 'To deliver handmade carpets and rugs that reflect quality, creativity, craftsmanship, and lasting customer satisfaction across global interiors.',
    },
    {
      id: 'vision',
      label: 'Our Vision',
      text: 'To establish FavOri Expo as a trusted name in the international carpet and rug industry by combining Indian craftsmanship, innovative designs, premium materials, and customer-focused business practices.',
    },
  ],
  internationalBuyers: {
    eyebrow: 'International Buyer Enquiries',
    heading: 'Partnering with global trade & design buyers.',
    lead: 'We welcome enquiries from importers, wholesalers, retailers, interior designers, distributors, and private-label brands seeking carpet sourcing and customized product development from India.',
    segments: [
      {
        title: 'Importers',
        detail: 'Export-ready bulk shipments with IEC & ISO compliance',
      },
      {
        title: 'Wholesalers',
        detail: 'Consistent dye lots and scalable loom capacity',
      },
      {
        title: 'Retailers',
        detail: 'Curated collections across hand-knotted, tufted & handloom weaves',
      },
      {
        title: 'Interior Designers',
        detail: 'Bespoke sizes, shapes, colour matching & strike-off swatches',
      },
      {
        title: 'Distributors',
        detail: 'Dependable multi-region supply directly from Bhadohi',
      },
      {
        title: 'Private-Label Brands',
        detail: 'Exclusive CAD design development aligned to brand identity',
      },
    ],
  },
  values: {
    eyebrow: 'Core Principles',
    heading: 'What guides every loom and delivery.',
    items: [
      {
        id: 'quality',
        title: 'Quality',
        description:
          'Natural long-staple fibers, dense construction, and meticulous finishing verified on every batch.',
        icon: 'Award',
      },
      {
        id: 'reliability',
        title: 'Reliability',
        description:
          'Transparent production milestones and dependable bulk fulfillment tailored to project schedules.',
        icon: 'Clock',
      },
      {
        id: 'innovation',
        title: 'Innovation',
        description:
          'Digital CAD visualization and progressive dyeing techniques paired with timeless handcrafting.',
        icon: 'Sparkles',
      },
      {
        id: 'integrity',
        title: 'Integrity',
        description:
          'Honest material specifications, fair artisan practices, and long-term partnership accountability.',
        icon: 'Handshake',
      },
    ],
  },
};

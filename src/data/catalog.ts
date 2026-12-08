import type { GarmentSize, LookbookPost, OrderRecord, Product, QualityPillar } from '../types';

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCSi437AzP5IB_lcxL2WjDVIlHWIxHY5Pw6no9qDhtPlqaa7iYuK957iIqbu8XSg2KUVXEkhUEhuSX3T_3ONrpMsfkixo5OrGLBK_3T48M8YguPdeQwsg942b8diLHVykDPMlsxUk5UKcPO7ayEY-NskvTY2yQVfjMbp0ymBMNggLiSQL2dn_S4QNqDVpPuoBy4as6nm-c9MwIubqT65OCEHtTf5y6WNvEHE7B7jKuBuuU6RNBMHTsO';

export const STORY_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAez03i5G8Dn0BymjYSqoIAKCFymw6aP1--LSM4xa07nhPQkI2Cagi7sfj4bcMv4a7obUOxflGv6BJTabPTAE8walY5SXmehOaMfk2BQkZPH-3GxTrNAdu0vzCC58U6w83KpvDSs1_BRXnCncAifyXpjK4Sp6xNuf0HquZHQ9zMGWR3AdeHib472acyMlboew63-7uIhWWdfBe4hvYopZF4crwwhFHo2XebgyfDLPgQkRdN_px6';

export const ALL_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCTS: Product[] = [
  {
    id: '01-heavy-box-tee',
    name: '01 Heavy Box Tee',
    fullName: '01 Heavyweight Box Tee',
    price: 85,
    gsm: 320,
    primaryColor: 'Matte Obsidian',
    badge: 'NEW DROP',
    categories: ['new', 'tees'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDSxps7jXq9LwVrjYSvfAap4MX_LRZ-mxmgnNtZhCzRxNnsO_mPnxTHklsolIDRDzYe2mXSL20mBwER-VBKuga7EMWhzg7o708ddJBT49rWj-2-jVoxWcj2H9yL9kNRZcHLnY4yAgBbopzGz223Mf4fzhvheitXRStbttILMhEj_vKjsR9Qv98Qhe5NFdj4RQs08xRmDsjo6XSGivjRchkokG-enULnCV7fVKfkTjqYGNNTdkyhEc0Kkw',
    alt: '01 Heavyweight Box Tee in Matte Obsidian',
    description:
      'Our foundational silhouette. Custom-milled 100% combed cotton with a dense 1-inch ribbed collar and dropped shoulder seam engineered to hold its structure wash after wash.',
    fabricSpec: '320 GSM · 100% Long-Staple Combed Cotton · Enzyme Pre-Washed',
    fitNotes: 'Architectural boxy cut with dropped shoulders and slightly cropped hem.',
    swatches: [
      { name: 'Matte Obsidian', hex: '#000000' },
      { name: 'Bone White', hex: '#E5E2E1', bordered: true },
      { name: 'Washed Ash', hex: '#5F5E5E', bordered: true },
    ],
    sizes: ALL_SIZES,
  },
  {
    id: '3yi-core-tee',
    name: '3YI Core Tee',
    fullName: '3YI Core Drop-Shoulder Tee',
    price: 78,
    gsm: 300,
    primaryColor: 'Bone White',
    badge: 'BEST SELLER',
    categories: ['new', 'best', 'tees'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAkLi2EEWBvFqHeVgFCd8UexeHsB96gSdI1t0-p7xWexr6l1pcFKwp3O-M5QeB1Zoa9bsKU-XHksmO4D3UmMyFHIMYxbYGuE9RYA_8SKS0EJdcEqsNNEFuljTBjaJA-qmTm8m92tXhBKnTDucxdtVsEeKqXiJxLiNXo57sYwRvc4mi58CsxBWqPNWPxWB0U5ZY5wkaikjh7GWIjNuAdfCNcGoVbC6l6a-9WiE8sANey26S-iUM',
    alt: '3YI Core Drop-Shoulder Tee in Bone White',
    description:
      'Everyday uniformity refined. Knitted at 300 GSM for breathable year-round layering while maintaining crisp drape and opaque coverage.',
    fabricSpec: '300 GSM · 100% Combed Jersey · Double-Needle Coverstitched',
    fitNotes: 'Relaxed drop-shoulder profile true to size across XS to XXL.',
    swatches: [
      { name: 'Bone White', hex: '#E5E2E1', bordered: true },
      { name: 'Matte Obsidian', hex: '#000000' },
    ],
    sizes: ALL_SIZES,
  },
  {
    id: '02-vintage-wash-tee',
    name: '02 Vintage Wash Tee',
    fullName: '02 Vintage Wash Tee',
    price: 90,
    gsm: 340,
    primaryColor: 'Charcoal Ash',
    badge: 'BEST SELLER',
    categories: ['best', 'tees'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB76AoJt0lGe8B37f-xnnBj_OiByWNlo97JiEFoXhviSUyFpzr6rZZG0JR-PALWue7hFvnY-XyDSn9CrC1IXHt5ysln833oqeqTBmdzWq2eFAAENFQEWji41bAOU2WnmCStoljQA-5JysY0lTUG1JL-MMZnslq9pfvWw-FDTqWj-IVBR3KxuosKWc6AauEEUEd3sh_6o6_52zzgpWhdQFG1_WvT4S5_n2n7VjffoZLG7btZavJ70w',
    alt: '02 Vintage Wash Architectural Tee in Charcoal Ash',
    description:
      'Our heaviest jersey at 340 GSM, garment-dyed and mineral-washed for subtle tonal depth along every seam and a broken-in handfeel from day one.',
    fabricSpec: '340 GSM · Pigment-Dyed Heavy Cotton · Reinforced 1-Inch Collar',
    fitNotes: 'Oversized structured torso; size down for a closer fit.',
    swatches: [
      { name: 'Charcoal Ash', hex: '#5F5E5E' },
      { name: 'Matte Obsidian', hex: '#000000' },
    ],
    sizes: ALL_SIZES,
  },
  {
    id: '03-mock-neck-tee',
    name: '03 Mock-Neck Tee',
    fullName: '03 Mock-Neck Essential Tee',
    price: 82,
    gsm: 310,
    primaryColor: 'Heather Stone',
    badge: 'NEW DROP',
    categories: ['new', 'tees'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBwncddiqoqZ8yXaRGPrufqU51woeV6lntmj2XFNn7fureNqQQtNAldGod9CfHgaHzrIbF2R8BzV8kmAoQJEQDeBnhf8_idda7PHhJ6ZriMHbrafb5C0I80Bj5G0cc0oaCKHhiNnKfbjS35q9ZHOj0XFU37hUxKttS-DYbnLVBid8Cj4c9f0LdfEkFZhMvRggt2WRtEDfd4uoqNma703qYTb3qQo4je550hNOBp4mItgmJ6TU2PMBxD',
    alt: '03 Minimalist Mock-Neck Tee in Heather Stone',
    description:
      'Elevated neckline geometry with a tailored 1.4-inch mock collar that frames outer layers cleanly without restriction.',
    fabricSpec: '310 GSM · Compact-Spun Combed Cotton · High-Recovery Ribbing',
    fitNotes: 'Balanced boxy fit with clean elbow-grazing sleeve length.',
    swatches: [
      { name: 'Heather Stone', hex: '#DDD9D8', bordered: true },
      { name: 'Matte Obsidian', hex: '#000000' },
    ],
    sizes: ALL_SIZES,
  },
];

export const QUALITY_PILLARS: QualityPillar[] = [
  {
    roman: 'PILLAR I',
    filledCircles: 1,
    title: 'Fabric Density',
    description:
      '300–340 GSM long-staple combed cotton milled for structure without stiffness.',
  },
  {
    roman: 'PILLAR II',
    filledCircles: 2,
    title: 'Architectural Drape',
    description:
      'Dropped shoulders and calibrated boxy proportions tested across XS to XXL.',
  },
  {
    roman: 'PILLAR III',
    filledCircles: 3,
    title: 'Seam Durability',
    description:
      'Double-needle coverstitching and reinforced 1-inch collar ribbing that never sags.',
  },
  {
    roman: 'PILLAR IV',
    filledCircles: 4,
    title: 'Everyday Comfort',
    description:
      'Enzyme pre-washed for a breathable, lived-in handfeel from the first wear.',
  },
];

export const LOOKBOOK_POSTS: LookbookPost[] = [
  {
    id: 'ig-1',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDS55Th-oIc__NqkiS7cA1sOzzG_qgZBzrfl_i2IM6LhHD-r7j_IecIV_DW03-UnTbAeZoWqKQ-Rtdu4EYfo4SKum3GpurMcawzCefCwqd6tmHGsDhB1i-HJBEkm3gd2WyeG8WNDwWPZ36R-wXENbn7R04l8Sa0oK8X1Y6R7GoVU-lt9469eZDndssOozgzbwkDzFPc8QImnohfSIf1-XWjzp91Sf5wsRFTHLAI5tWPWFc',
    alt: '7 RANE street style lookbook in matte black tee',
    handle: '@7RANE.OFFICIAL',
    caption: 'Series 01 street uniform — 320 GSM Matte Obsidian worn in size L.',
    featuredProductId: '01-heavy-box-tee',
  },
  {
    id: 'ig-2',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMN95yFSWtSgRL1GYG1Lk-DmB0RZMubJ32YwD9fzE7OFpeGw7JSAAwDnAzkIaMNWNi-SF6LTDBeFZ6h9NsDUVElNQpqMXELd5fzAY8XpLr7YKvi7UgSiCqpsuPP9TePhpN4p43xzxJSQ4QgUQtdFIOKzX4Zny4pz33oc3MfNPB7xrMohQY79ITbTa2zjow7u0hK8dSSTlD0Oid1rVw2URy4lbjIRXnYvKInw6TivRkMQ',
    alt: '7 RANE folded monochrome heavyweight t-shirts',
    handle: '@7RANE.OFFICIAL',
    caption: 'Archival color stack: Matte Obsidian, Charcoal Ash, and Bone White.',
    featuredProductId: '02-vintage-wash-tee',
  },
  {
    id: 'ig-3',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDHgf1qOuMRgl4V5EYYw7brWleUd40ONYdY6o7cZrLiCjcQH0TnLNIGz8jaKigNdvgc-ZC9pJqJb2YfNGVSoczCTgcn78oqV4kYE6R_-FPXoXndgekLNf08ukdo9SzLtQBC_FYMr-Ml8rtLyBvzPBhrTv3opcQiCc_Bl3PrmEIVMpLL2SC8rFot6-6FO_0zGECfmVBw4-Y8jP9IpQYG0jvBaC1F0-mPy5Ua_FwjDZdTuZM',
    alt: '7 RANE bone white boxy t-shirt in sunlight',
    handle: '@7RANE.OFFICIAL',
    caption: '3YI Core Tee in Bone White. Crisp shoulder line in natural daylight.',
    featuredProductId: '3yi-core-tee',
  },
  {
    id: 'ig-4',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDWH5J8dZlM06IsPSrkhIZBj_GgKKh09r_gsxwGz3R2M-qcrBtMtx0I1KEWRt7X-NAbvmsQEnT6AJnCG1U5qAPoGQmar8ak-AV9iZp8jizLav7XXBsIvIl4JZVxrYRd5iZM05qMJZfCp2wmbmZlZQDWF5PIyVqCDwVwbQLC3WQdmtwWiKsD2UYBivZ7HPDPpK_Uc0Z-vlo7XBwbmVJcioiuaRcCgQE88iM7SInYCRNNTAs',
    alt: '7 RANE charcoal ribbed collar detail',
    handle: '@7RANE.OFFICIAL',
    caption: 'High-density 1-inch collar ribbing engineered to hold tension indefinitely.',
    featuredProductId: '03-mock-neck-tee',
  },
];

export const SIZE_GUIDE_ROWS = [
  { size: 'XS', chest: '21.5"', length: '26.5"', shoulder: '20.0"' },
  { size: 'S', chest: '22.5"', length: '27.5"', shoulder: '21.0"' },
  { size: 'M', chest: '23.5"', length: '28.5"', shoulder: '22.0"' },
  { size: 'L', chest: '24.5"', length: '29.5"', shoulder: '23.0"' },
  { size: 'XL', chest: '26.0"', length: '30.5"', shoulder: '24.0"' },
  { size: 'XXL', chest: '27.5"', length: '31.5"', shoulder: '25.0"' },
];

export const INITIAL_CART_ITEMS = [
  {
    productId: '01-heavy-box-tee',
    name: '01 Heavyweight Box Tee',
    price: 85,
    color: 'Matte Obsidian',
    size: 'L' as GarmentSize,
    qty: 1,
    img: PRODUCTS[0].image,
  },
  {
    productId: '3yi-core-tee',
    name: '3YI Core Drop-Shoulder Tee',
    price: 78,
    color: 'Bone White',
    size: 'M' as GarmentSize,
    qty: 1,
    img: PRODUCTS[1].image,
  },
];

export const SAMPLE_ORDER: OrderRecord = {
  orderId: '7R-1042',
  createdAt: '2026-12-06',
  status: 'Confirmed — Preparing Shipment',
  paymentMethod: 'COD',
  customerName: 'Aria Mercer',
  phone: '+1 (555) 284-1904',
  address: '412 Mercer St, Suite 4B',
  postalCode: '10013',
  items: INITIAL_CART_ITEMS,
  subtotal: 163,
  shippingFee: 0,
  total: 163,
};

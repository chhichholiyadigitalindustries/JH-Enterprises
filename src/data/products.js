import gan65wImg from '../assets/images/prod-gan-65w.jpg';
import gan20wImg from '../assets/images/prod-gan-20w.jpg';
import car45wImg from '../assets/images/prod-car-45w.jpg';
import cableUsbcImg from '../assets/images/prod-cable-usbc.jpg';
import cableLightningImg from '../assets/images/prod-cable-lightning.jpg';
import earbudsAncImg from '../assets/images/prod-earbuds-anc.jpg';
import neckbandImg from '../assets/images/prod-neckband.jpg';
import powerbank10kImg from '../assets/images/prod-powerbank-10k.jpg';
import powerbank20kImg from '../assets/images/prod-powerbank-20k.jpg';
import coverMagsafeImg from '../assets/images/prod-cover-magsafe.jpg';
import coverClearImg from '../assets/images/prod-cover-clear.svg';
import glassPrivacyImg from '../assets/images/prod-glass-privacy.svg';
import glassMatteImg from '../assets/images/prod-glass-matte.svg';
import holderDeskImg from '../assets/images/prod-holder-desk.svg';
import wirelessDockImg from '../assets/images/prod-wireless-dock.svg';
import promoEditorialImg from '../assets/images/promo-editorial.jpg';
import promoSecondaryImg from '../assets/images/promo-secondary.jpg';

/**
 * Demo product catalog for JH ENTERPRISES.
 * Note: Pricing, wholesale unit rates, stock status, ratings, and review counts
 * are illustrative sample demo data for Phase 1 frontend architecture.
 */
export const products = [
  {
    id: 'jh-gan-65w',
    slug: 'aerocharge-65w-dual-usbc-gan-charger',
    name: 'AeroCharge 65W Dual USB-C GaN Charger',
    category: 'Chargers & Adapters',
    categorySlug: 'chargers-adapters',
    brand: 'JH ProSeries',
    price: 1899,
    originalPrice: 2499,
    wholesalePrice: 1240,
    minimumOrderQuantity: 10,
    rating: 4.8,
    reviewCount: 42,
    stockStatus: 'In Stock',
    images: [gan65wImg, promoSecondaryImg],
    shortDescription: 'Compact 65W Gallium Nitride dual-port PD 3.0 wall adapter for smartphones, tablets, and ultrabooks.',
    description:
      'Engineered with third-generation GaN architecture for cooler thermal operation in a pocketable chassis. Dual USB-C ports dynamically allocate power up to 65W single-port or 45W + 20W simultaneously, making it a flagship SKU for retail tech counters.',
    specifications: {
      Output: '65W Max (PD 3.0 / PPS)',
      Ports: '2 × USB-C',
      Technology: 'Gallium Nitride (GaN)',
      Finish: 'Matte Graphite + Brushed Trim',
      PackFormat: 'Retail Box (Demo)',
    },
    featured: true,
    bestseller: true,
    tags: ['gan', '65w', 'fast-charging', 'usb-c', 'bulk-ready'],
    isDemoData: true,
  },
  {
    id: 'jh-gan-20w',
    slug: 'voltcore-20w-pd-mini-wall-adapter',
    name: 'VoltCore 20W PD Mini Wall Adapter',
    category: 'Chargers & Adapters',
    categorySlug: 'chargers-adapters',
    brand: 'JH Essential',
    price: 699,
    originalPrice: 999,
    wholesalePrice: 410,
    minimumOrderQuantity: 20,
    rating: 4.7,
    reviewCount: 64,
    stockStatus: 'In Stock',
    images: [gan20wImg, gan65wImg],
    shortDescription: 'Everyday 20W USB-C Power Delivery compact adapter with reinforced aluminum port bezel.',
    description:
      'A high-turnover everyday fast-charging adapter designed for mainstream smartphones. Built with multi-layer surge protection and a scratch-resistant matte polycarbonate shell.',
    specifications: {
      Output: '20W USB-C PD 3.0',
      Ports: '1 × USB-C',
      Input: '100–240V ~ 50/60Hz',
      Finish: 'Matte Ceramic White',
      PackFormat: 'Retail Box (Demo)',
    },
    featured: false,
    bestseller: true,
    tags: ['20w', 'pd', 'adapter', 'everyday'],
    isDemoData: true,
  },
  {
    id: 'jh-car-45w',
    slug: 'drivepulse-45w-alloy-car-charger',
    name: 'DrivePulse 45W Dual-Port Alloy Car Charger',
    category: 'Chargers & Adapters',
    categorySlug: 'chargers-adapters',
    brand: 'JH ProSeries',
    price: 899,
    originalPrice: 1299,
    wholesalePrice: 540,
    minimumOrderQuantity: 15,
    rating: 4.6,
    reviewCount: 28,
    stockStatus: 'In Stock',
    images: [car45wImg, promoEditorialImg],
    shortDescription: 'CNC anodized aluminum 45W car charger with dual high-speed ports and subtle LED ring.',
    description:
      'Low-profile flush-fit car adapter crafted from heat-dissipating gunmetal aluminum alloy. Delivers simultaneous fast charging for driver and passenger devices on 12V–24V vehicle sockets.',
    specifications: {
      Output: '45W Combined Fast Charge',
      Chassis: 'Anodized Gunmetal Alloy',
      Compatibility: '12V – 24V Vehicles',
      Indicator: 'Soft Blue Ambient Ring',
      PackFormat: 'Blister / Box Pack (Demo)',
    },
    featured: true,
    bestseller: false,
    tags: ['car-charger', '45w', 'alloy', 'travel'],
    isDemoData: true,
  },
  {
    id: 'jh-cable-100w',
    slug: 'kevlarweave-100w-usbc-cable-15m',
    name: 'KevlarWeave 100W USB-C to USB-C Cable (1.5m)',
    category: 'Cables',
    categorySlug: 'cables',
    brand: 'JH ProSeries',
    price: 499,
    originalPrice: 749,
    wholesalePrice: 275,
    minimumOrderQuantity: 25,
    rating: 4.9,
    reviewCount: 73,
    stockStatus: 'In Stock',
    images: [cableUsbcImg, cableLightningImg],
    shortDescription: 'Double-braided 100W E-Marker USB-C cable with anodized strain-relief housings.',
    description:
      'High-density ballistic nylon weave engineered against daily fraying and sharp bends. Embedded E-Marker chip supports stable 5A / 100W Power Delivery and 480Mbps data sync.',
    specifications: {
      Length: '1.5 Meters',
      PowerRating: '100W (20V / 5A) E-Marker',
      Connectors: 'USB-C to USB-C',
      Jacket: 'Double-Braided Graphite Nylon',
      PackFormat: 'Hanging Retail Sleeve (Demo)',
    },
    featured: true,
    bestseller: true,
    tags: ['100w', 'usb-c', 'braided', 'cable'],
    isDemoData: true,
  },
  {
    id: 'jh-cable-lightning',
    slug: 'duraflex-usbc-to-lightning-braided-cable',
    name: 'DuraFlex USB-C to Lightning Braided Cable (1.2m)',
    category: 'Cables',
    categorySlug: 'cables',
    brand: 'JH Essential',
    price: 549,
    originalPrice: 799,
    wholesalePrice: 310,
    minimumOrderQuantity: 25,
    rating: 4.7,
    reviewCount: 38,
    stockStatus: 'In Stock',
    images: [cableLightningImg, cableUsbcImg],
    shortDescription: 'Tangle-free silver-weave PD fast charging cable with brushed aluminum connectors.',
    description:
      'Designed for 20W+ rapid charging of Lightning-equipped phones and tablets. Reinforced neck collars withstand repeated bending while maintaining clean retail shelf appeal.',
    specifications: {
      Length: '1.2 Meters',
      PowerRating: 'Up to 27W PD Fast Charge',
      Connectors: 'USB-C to Lightning',
      Jacket: 'Silver-Gray Braided Nylon',
      PackFormat: 'Hanging Retail Sleeve (Demo)',
    },
    featured: false,
    bestseller: false,
    tags: ['lightning', 'usb-c', 'braided', 'cable'],
    isDemoData: true,
  },
  {
    id: 'jh-earbuds-anc',
    slug: 'soundcraft-pro-anc-wireless-earbuds',
    name: 'SoundCraft Pro ANC True Wireless Earbuds',
    category: 'Earphones & Audio',
    categorySlug: 'earphones-audio',
    brand: 'JH Acoustic',
    price: 2199,
    originalPrice: 3299,
    wholesalePrice: 1420,
    minimumOrderQuantity: 10,
    rating: 4.8,
    reviewCount: 51,
    stockStatus: 'In Stock',
    images: [earbudsAncImg, neckbandImg],
    shortDescription: 'Matte slate TWS earbuds with hybrid noise reduction, quad-mic calls, and USB-C charging case.',
    description:
      'Tuned 11mm dynamic drivers deliver balanced clarity alongside up to 32 hours of combined playback. Features tactile matte finish resistant to pocket scuffs and sweat.',
    specifications: {
      Connectivity: 'Bluetooth 5.3',
      Drivers: '11mm Dynamic Titanium-Coated',
      Playtime: 'Up to 32 Hours Total (Demo)',
      Charging: 'USB-C Fast Charge Case',
      PackFormat: 'Magnetic Retail Box (Demo)',
    },
    featured: true,
    bestseller: true,
    tags: ['tws', 'anc', 'earbuds', 'bluetooth'],
    isDemoData: true,
  },
  {
    id: 'jh-neckband',
    slug: 'soniclite-magnetic-bluetooth-neckband',
    name: 'SonicLite Magnetic Bluetooth Neckband',
    category: 'Earphones & Audio',
    categorySlug: 'earphones-audio',
    brand: 'JH Acoustic',
    price: 999,
    originalPrice: 1499,
    wholesalePrice: 590,
    minimumOrderQuantity: 15,
    rating: 4.6,
    reviewCount: 47,
    stockStatus: 'In Stock',
    images: [neckbandImg, earbudsAncImg],
    shortDescription: 'Lightweight flexible collar neckband with magnetic snap earbuds and brushed alloy controls.',
    description:
      'Built for all-day commuting and voice clarity. Memory-flex silicone collar rests naturally on the shoulders while anodized inline controls provide tactile playback management.',
    specifications: {
      Connectivity: 'Bluetooth 5.3 Dual Pairing',
      Earbuds: 'Magnetic Snap-Lock',
      Playtime: 'Up to 36 Hours (Demo)',
      Finish: 'Deep Navy & Brushed Gunmetal',
      PackFormat: 'Window Retail Box (Demo)',
    },
    featured: false,
    bestseller: false,
    tags: ['neckband', 'audio', 'wireless', 'commute'],
    isDemoData: true,
  },
  {
    id: 'jh-powerbank-10k',
    slug: 'magslim-10000mah-aluminum-power-bank',
    name: 'MagSlim 10000mAh 22.5W Aluminum Power Bank',
    category: 'Power Banks',
    categorySlug: 'power-banks',
    brand: 'JH Energy',
    price: 1799,
    originalPrice: 2399,
    wholesalePrice: 1180,
    minimumOrderQuantity: 10,
    rating: 4.8,
    reviewCount: 39,
    stockStatus: 'In Stock',
    images: [powerbank10kImg, promoEditorialImg],
    shortDescription: 'Ultra-slim anodized aluminum 10000mAh power bank with magnetic wireless alignment.',
    description:
      'Combines 15W magnetic wireless snap convenience with 22.5W wired USB-C fast output in a machined aluminum shell. Ideal for premium retail accessory displays.',
    specifications: {
      Capacity: '10,000 mAh Li-Polymer',
      WiredOutput: '22.5W USB-C PD',
      WirelessOutput: '15W Magnetic Alignment',
      Body: 'Bead-Blasted Aluminum Alloy',
      PackFormat: 'Retail Box (Demo)',
    },
    featured: true,
    bestseller: true,
    tags: ['power-bank', '10000mah', 'magnetic', 'aluminum'],
    isDemoData: true,
  },
  {
    id: 'jh-powerbank-20k',
    slug: 'terracell-20000mah-pd-digital-power-bank',
    name: 'TerraCell 20000mAh PD Digital Power Bank',
    category: 'Power Banks',
    categorySlug: 'power-banks',
    brand: 'JH Energy',
    price: 2299,
    originalPrice: 2999,
    wholesalePrice: 1520,
    minimumOrderQuantity: 10,
    rating: 4.7,
    reviewCount: 33,
    stockStatus: 'In Stock',
    images: [powerbank20kImg, powerbank10kImg],
    shortDescription: 'High-capacity 20000mAh portable charger with flush LED percentage readout and multi-port PD.',
    description:
      'Designed for multi-day travel and heavy mobile workflows. Features an integrated flush numeric LED battery indicator and bi-directional 30W USB-C Power Delivery.',
    specifications: {
      Capacity: '20,000 mAh High-Density Cell',
      Output: '30W PD Multi-Port',
      Display: 'Flush Digital Percentage LED',
      Finish: 'Matte Obsidian Polycarbonate',
      PackFormat: 'Retail Box (Demo)',
    },
    featured: false,
    bestseller: false,
    tags: ['power-bank', '20000mah', 'digital', 'travel'],
    isDemoData: true,
  },
  {
    id: 'jh-cover-magsafe',
    slug: 'matteshield-magnetic-shockproof-phone-case',
    name: 'MatteShield Magnetic Shockproof Case',
    category: 'Mobile Covers',
    categorySlug: 'mobile-covers',
    brand: 'JH Armor',
    price: 599,
    originalPrice: 899,
    wholesalePrice: 290,
    minimumOrderQuantity: 25,
    rating: 4.8,
    reviewCount: 58,
    stockStatus: 'In Stock',
    images: [coverMagsafeImg, coverClearImg],
    shortDescription: 'Soft-touch matte obsidian protective cover with integrated magnetic ring and raised camera lip.',
    description:
      'Built with a rigid polycarbonate spine, shock-absorbing TPU perimeter, and recessed N52 magnetic array for secure charger and stand attachment.',
    specifications: {
      Material: 'Matte Soft-Touch PC + TPU',
      MagneticArray: 'Built-in Alignment Ring',
      Protection: 'Raised Camera & Screen Lip',
      Compatibility: 'Popular Flagship Models (Demo)',
      PackFormat: 'Retail Tray Box (Demo)',
    },
    featured: true,
    bestseller: true,
    tags: ['case', 'cover', 'magnetic', 'matte'],
    isDemoData: true,
  },
  {
    id: 'jh-cover-clear',
    slug: 'crystalguard-anti-yellowing-hybrid-case',
    name: 'CrystalGuard Anti-Yellowing Hybrid Case',
    category: 'Mobile Covers',
    categorySlug: 'mobile-covers',
    brand: 'JH Armor',
    price: 449,
    originalPrice: 699,
    wholesalePrice: 215,
    minimumOrderQuantity: 30,
    rating: 4.5,
    reviewCount: 44,
    stockStatus: 'In Stock',
    images: [coverClearImg, coverMagsafeImg],
    shortDescription: 'Optical-clarity hard backplate with frosted shock-cushion bumper and magnetic ring.',
    description:
      'UV-stabilized acrylic back resists discoloration while air-pocket corners absorb everyday drops without adding bulk.',
    specifications: {
      Material: 'UV-Coated Acrylic + Frost Bumper',
      Clarity: 'Optical Clear Backplate',
      Buttons: 'Independent Tactile Metallic',
      Compatibility: 'Multi-Model Wholesale Assortment',
      PackFormat: 'Retail Sleeve (Demo)',
    },
    featured: false,
    bestseller: false,
    tags: ['clear-case', 'hybrid', 'cover', 'shockproof'],
    isDemoData: true,
  },
  {
    id: 'jh-glass-privacy',
    slug: 'edgelock-9h-tempered-glass-pack-2',
    name: 'EdgeLock 9H Tempered Glass (Pack of 2)',
    category: 'Tempered Glass',
    categorySlug: 'tempered-glass',
    brand: 'JH Armor',
    price: 399,
    originalPrice: 599,
    wholesalePrice: 175,
    minimumOrderQuantity: 30,
    rating: 4.7,
    reviewCount: 61,
    stockStatus: 'In Stock',
    images: [glassPrivacyImg, glassMatteImg],
    shortDescription: 'Aluminosilicate 9H edge-to-edge screen protector with oleophobic coating and dust-free kit.',
    description:
      'High-alumina tempered glass rated at 9H surface hardness with precision 2.5D curved edges for case-friendly installation and crisp touch responsiveness.',
    specifications: {
      Hardness: '9H Aluminosilicate Glass',
      Thickness: '0.33mm Ultra-Thin',
      Coating: 'Hydrophobic & Oleophobic',
      PackContents: '2 × Glass + Alignment Kit (Demo)',
      PackFormat: 'Retail Box (Demo)',
    },
    featured: true,
    bestseller: false,
    tags: ['tempered-glass', '9h', 'screen-protector'],
    isDemoData: true,
  },
  {
    id: 'jh-glass-matte',
    slug: 'clearcoat-anti-glare-matte-tempered-glass',
    name: 'ClearCoat Anti-Glare Matte Tempered Glass',
    category: 'Tempered Glass',
    categorySlug: 'tempered-glass',
    brand: 'JH Armor',
    price: 349,
    originalPrice: 549,
    wholesalePrice: 155,
    minimumOrderQuantity: 30,
    rating: 4.6,
    reviewCount: 29,
    stockStatus: 'Low Stock',
    images: [glassMatteImg, glassPrivacyImg],
    shortDescription: 'Micro-etched satin matte glass designed for glare reduction, smooth swipes, and smudge control.',
    description:
      'Popular among outdoor commuters and mobile gamers, the micro-etched matte finish eliminates harsh reflections while keeping fingerprint smudges to a minimum.',
    specifications: {
      Finish: 'Satin Anti-Glare Matte',
      Hardness: '9H Tempered Edge-to-Edge',
      Thickness: '0.33mm Case-Friendly',
      PackFormat: 'Retail Protective Pack (Demo)',
    },
    featured: false,
    bestseller: false,
    tags: ['matte-glass', 'anti-glare', 'tempered-glass'],
    isDemoData: true,
  },
  {
    id: 'jh-holder-desk',
    slug: 'axisfold-cnc-aluminum-desk-stand',
    name: 'AxisFold CNC Aluminum Desk Phone Stand',
    category: 'Mobile Holders',
    categorySlug: 'mobile-holders',
    brand: 'JH Studio',
    price: 799,
    originalPrice: 1199,
    wholesalePrice: 460,
    minimumOrderQuantity: 15,
    rating: 4.9,
    reviewCount: 35,
    stockStatus: 'In Stock',
    images: [holderDeskImg, wirelessDockImg],
    shortDescription: 'Foldable dual-hinge CNC aluminum desktop stand with anti-slip silicone cradle.',
    description:
      'Machined from solid aerospace-grade aluminum with a weighted base and stiff dual-axis hinges that hold smartphones or mini tablets steady at any viewing angle.',
    specifications: {
      Material: 'CNC Anodized Aluminum Alloy',
      Mechanism: 'Dual-Axis Foldable Hinge',
      Pads: 'High-Friction Silicone Grips',
      Finish: 'Space Gray Matte',
      PackFormat: 'Retail Box (Demo)',
    },
    featured: true,
    bestseller: true,
    tags: ['stand', 'holder', 'aluminum', 'desk'],
    isDemoData: true,
  },
  {
    id: 'jh-smart-dock',
    slug: 'magdock-3in1-foldable-wireless-charging-pad',
    name: 'MagDock 3-in-1 Foldable Wireless Charging Pad',
    category: 'Smart Accessories',
    categorySlug: 'smart-accessories',
    brand: 'JH Studio',
    price: 2499,
    originalPrice: 3499,
    wholesalePrice: 1650,
    minimumOrderQuantity: 10,
    rating: 4.8,
    reviewCount: 26,
    stockStatus: 'In Stock',
    images: [wirelessDockImg, promoSecondaryImg],
    shortDescription: 'All-in-one 15W magnetic wireless charging pad for smartphone, earbuds case, and watch.',
    description:
      'Consolidates bedside and office desk cables into a single slim folding wireless station. Features foreign-object detection and thermal regulation.',
    specifications: {
      Output: '15W Phone + 5W Earbuds + 3W Watch',
      Input: 'USB-C PD 20W+ Recommended',
      Safety: 'FOD & Thermal Protection',
      Finish: 'Matte Slate Soft-Touch',
      PackFormat: 'Retail Presentation Box (Demo)',
    },
    featured: false,
    bestseller: true,
    tags: ['wireless-charger', '3-in-1', 'smart', 'dock'],
    isDemoData: true,
  },
];

export const featuredProducts = products.filter((p) => p.featured);
export const bestsellerProducts = products.filter((p) => p.bestseller);

export function getProductById(idOrSlug) {
  return (
    products.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null
  );
}

export function filterProducts({
  category = 'all',
  query = '',
  sort = 'featured',
} = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  let list = products.filter((item) => {
    const matchesCategory =
      !category || category === 'all' || item.categorySlug === category;
    const matchesQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.shortDescription.toLowerCase().includes(normalizedQuery) ||
      item.tags.some((t) => t.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesQuery;
  });

  switch (sort) {
    case 'price-asc':
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case 'bestsellers':
      list = [...list].sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
      break;
    default:
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return list;
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
